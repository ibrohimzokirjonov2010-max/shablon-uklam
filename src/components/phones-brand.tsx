"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bell, BookOpen, Box, Camera, ChartNoAxesColumn, Check, ChevronDown, CircleQuestionMark, Clock, CreditCard, Crown, Download, Ellipsis, Eye, FileText, Globe, Headphones, House, Image as ImageIcon, Info, Languages, Layers, LayoutGrid, Link as LinkIcon, LogOut, Mail, Mic, Monitor, Palette, Paperclip, Pencil, Phone, Plus, RotateCw, Rocket, Send, Settings, ShieldCheck, ShoppingCart, Sparkles, Sprout, Square, Tag, Trash2, Truck, User, UserPlus, Users, WifiOff, X, Zap, Heart } from "lucide-react";
import { Arrow, Bar, BrandTop, Btn, FindFilter, Foot, In, OkDot, Round, Scr, Seg, Sheet, ShopTop, Tabs, Tag2, Thumb, Tile, Title, Toggle, Veil, card, ph, som, type IconType } from "./phone-kit";
import { FadeHome, TelegramTile } from "./phones-shop";
import { BagIcon, GoogleIcon } from "./icons";
import { MicMark, Orb, Waves, useSpeech } from "./voice-kit";
import { useApp } from "@/lib/data/store";
import type { PlanId } from "@/lib/data/types";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------- 65 yordam */

const BotIcon: IconType = function BotIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden><path d="M12 3.500v3M3.500 12v4M20.500 12v4" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" /><circle cx="12" cy="3.300" r="1.400" fill="currentColor" /><rect x="5" y="6.500" width="14" height="13" rx="4" fill="currentColor" /><circle cx="9.300" cy="12" r="1.500" fill="#0a63ff" /><circle cx="14.700" cy="12" r="1.500" fill="#0a63ff" /><path d="M9.500 16h5" stroke="#0a63ff" strokeWidth="1.500" strokeLinecap="round" /></svg>;
};
const Bot = ({ size = 34, round = true }: { size?: number; round?: boolean }) => <span className="grid shrink-0 place-items-center bg-[#0a63ff] text-white" style={{ width: size, height: size, borderRadius: round ? "50%" : size * 0.28 }}><BotIcon className="size-[70%]" /></span>;

function ChatTop() {
  const { toast } = useApp();
  return (
    <div className="phone-top flex h-[66px] shrink-0 items-center pl-[12px] pr-[12px] pt-[4px]">
      <Round href="/m" label="Orqaga" flat><ArrowLeft className="size-[23px]" strokeWidth={2.1} /></Round><span className="ml-[5px]"><Bot size={40} round={false} /></span>
      <span className="ml-[12px] whitespace-nowrap text-[13.500px] leading-[1.5] text-[#1d2745]"><b className="block text-[16px] font-semibold text-[#0b1233]">Yordamchi <span className="font-medium">· Onlayn</span> <span className="mb-[2px] inline-block size-[7px] rounded-full bg-[#22b14c]" /></b>Saytingiz bo‘yicha yordamchi</span>
      <span className="ml-auto flex items-center"><Round label="Ma’lumot" flat onClick={() => toast("info", "Yordamchi tayyor javoblar bilan ishlaydi")}><Info className="size-[24px]" strokeWidth={1.8} /></Round><Round href="/m/p/66/1" label="Yana" flat><Ellipsis className="size-[25px]" strokeWidth={2.4} /></Round></span>
    </div>
  );
}
const Today = () => <span className="mx-auto mt-[4px] block h-[26px] w-fit shrink-0 rounded-full bg-[#e8effb] px-[16px] text-[13.500px] leading-[26px]">Bugun</span>;
const bubble = "rounded-[16px] rounded-tl-[5px] border border-[#e5ecf8] bg-[#f1f6ff]";

function ChatBar({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  const { toast } = useApp();
  const { listening, live, start, stop } = useSpeech(onSend);
  const send = () => { if (text.trim()) { onSend(text.trim()); setText(""); } };
  return (
    <form onSubmit={(event) => { event.preventDefault(); send(); }} className="mt-auto flex h-[100px] shrink-0 items-start gap-[9px] border-t border-[#e6ecf7] bg-white px-[14px] pt-[10px]">
      <label className="grid size-[44px] cursor-pointer place-items-center"><input type="file" className="sr-only" onChange={(event) => event.target.files?.[0] && toast("success", `${event.target.files[0].name} biriktirildi`)} /><Paperclip className="size-[22px]" /><span className="sr-only">Fayl biriktirish</span></label>
      <input value={listening ? live : text} onChange={(event) => setText(event.target.value)} placeholder={listening ? "Tinglayapman..." : "Xabar yozing..."} aria-label="Xabar" className="h-[44px] min-w-0 flex-1 rounded-full border border-[#dbe4f4] bg-white px-[18px] text-[16px] outline-none placeholder:text-[#6b7693] focus:border-[#1769ff]" />
      {text ? <button type="submit" aria-label="Yuborish" className="grid size-[44px] place-items-center rounded-full bg-primary text-white"><Send className="size-[20px]" /></button> : <button type="button" aria-label="Ovozli xabar" aria-pressed={listening} onClick={listening ? stop : start} className={cn("grid size-[44px] place-items-center rounded-full text-white", listening ? "bg-[#ee1f3c]" : "bg-primary")}><MicMark className="size-[25px]" /></button>}
    </form>
  );
}

type Line = { me: boolean; text: string };
function reply(text: string) {
  const ask = text.toLowerCase();
  if (/domen/.test(ask)) return "“Sayt → Domen” bo‘limida domeningizni yozing va DNS yozuvlarini qo‘shing.";
  if (/rang|dizayn|shrift/.test(ask)) return "“Sayt → Ranglar” bo‘limida tayyor mavzuni tanlang yoki o‘z rangingizni belgilang.";
  if (/mahsulot|narx/.test(ask)) return "Mahsulotlar bo‘limida + tugmasini bosing: rasm, narx va o‘lchamni 1 daqiqada kiritasiz.";
  if (/aksiya|chegirma|promo/.test(ask)) return "“Yana → Aksiyalar” bo‘limida promo-kod yarating va mijozlarga ulashing.";
  return "Savolingizni operatorga yetkazaman. Bu orada “Operator” tugmasi orqali ham bog‘lanishingiz mumkin.";
}
const Talk = ({ lines }: { lines: Line[] }) => <>{lines.map((line, index) => line.me ? <p key={index} className="ml-auto mt-[10px] max-w-[270px] shrink-0 rounded-[16px] rounded-br-[5px] bg-[#d8e7ff] px-[14px] py-[9px] text-[15px] leading-[1.4]">{line.text}</p> : <div key={index} className="mt-[10px] flex shrink-0 gap-[10px]"><Bot /><p className={cn(bubble, "max-w-[280px] px-[14px] py-[9px] text-[15px] leading-[1.4]")}>{line.text}</p></div>)}</>;

export function HelpPhone() {
  const [lines, setLines] = useState<Line[]>([]);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => { if (lines.length) list.current?.scrollTo({ top: 9999, behavior: "smooth" }); }, [lines]);
  const ask = (text: string) => setLines((old) => [...old, { me: true, text }, { me: false, text: reply(text) }]);
  const tips = [["Mahsulot qo‘shing", "Sotuvni boshlash uchun."], ["Dizaynni moslang", "Rang va shriftlarni o‘zgartiring."], ["Saytni e’lon qiling", "Mijozlar uchun havolani oling."]];
  const quick: [string, IconType, string][] = [["Mahsulot qo‘shish", Box, "/m/p/60/1"], ["Rangni o‘zgartirish", Palette, "/m/p/58/1"], ["Domen ulash", LinkIcon, "/m/p/64/3"], ["Operator", Headphones, "https://t.me/saytstudio_support"]];
  return (
    <Scr>
      <ChatTop />
      <div ref={list} className="scroll flex min-h-0 flex-1 flex-col px-[14px] pb-[12px]">
        <Today />
        <div className="mt-[13px] flex shrink-0 gap-[10px]"><Bot size={36} /><div className={cn(bubble, "flex-1 px-[12px] pb-[12px] pt-[10px]")}>
          <p className="text-[16px] leading-[1.55]"><b className="font-semibold">Salom, Ibrohim! 👋</b><br />Saytingizni yanada yaxshilashda sizga yordam beraman. Hoziroq quyidagilarni qilishingiz mumkin:</p>
          <div className="mt-[8px] rounded-[12px] bg-[#f9fbff] px-[8px] py-[4px]">{tips.map(([label, text], index) => <div key={label} className="flex h-[61px] items-center gap-[13px] border-b border-[#e8eef8] last:border-0"><span className="grid size-[29px] shrink-0 place-items-center rounded-full bg-[#0a63ff] text-[16px] font-medium text-white">{index + 1}</span><span className="text-[14.500px] leading-[1.45] text-[#36415f]"><b className="block text-[16px] font-semibold text-[#0b1233]">{label}</b>{text}</span></div>)}</div>
          <Link href="/m/p/59/1" className="mt-[12px] flex h-[47px] items-center gap-[12px] rounded-[11px] bg-primary px-[18px] text-[16.500px] font-medium text-white"><BagIcon className="size-[22px]" />Mahsulotlarga o‘tish<Arrow className="ml-auto" /></Link>
        </div></div>
        <span className="mt-[9px] shrink-0 text-right text-[13px] text-[#46506c]">13:36</span>
        <Talk lines={lines} />
        <div className="mt-auto flex shrink-0 flex-wrap gap-[10px] pt-[14px]">{quick.map(([label, Icon, href]) => <Link key={label} href={href} className={cn(card, "flex h-[40px] items-center gap-[8px] whitespace-nowrap !rounded-[12px] px-[11px] text-[14px] font-medium")}><Icon className="size-[19px] text-[#0a5cf0]" strokeWidth={1.9} />{label}</Link>)}</div>
      </div>
      <ChatBar onSend={ask} />
    </Scr>
  );
}

const VoiceNote = ({ text }: { text?: string }) => <div className="ml-auto mt-[11px] w-[272px] shrink-0 rounded-[15px] bg-[#dbe9ff] px-[12px] pb-[8px] pt-[9px]"><span className="flex items-center gap-[9px]"><span className="grid size-[34px] place-items-center rounded-full bg-[#0a63ff] text-white"><MicMark className="size-[20px]" /></span><Waves count={28} height={26} gap={2.6} width={2.4} fade="both" tone="#1769ff" /><b className="ml-auto text-[15.500px] font-medium">0:12</b></span>{text ? <p className="mt-[5px] text-[14px] italic">“{text}”</p> : null}<span className="flex items-center justify-end gap-[5px] text-[12.500px] text-[#46506c]">13:37 <svg viewBox="0 0 20 12" className="h-[10px] text-[#0a63ff]" fill="none" stroke="currentColor" strokeWidth="2"><path d="m1 6.500 4 4L13 2M8 10l1 1 9-9" /></svg></span></div>;

export function VoiceListen() {
  const router = useRouter();
  const [heard, setHeard] = useState("");
  const { listening, live, start, stop } = useSpeech((text) => { setHeard(text); window.setTimeout(() => router.push("/m/p/65/3"), 900); });
  return (
    <Scr>
      <ChatTop />
      <div className="flex min-h-0 flex-1 flex-col px-[14px]">
        <Today />
        <div className="mt-[13px] flex shrink-0 gap-[8px]"><Bot size={36} /><p className={cn(bubble, "w-[242px] px-[14px] py-[9px] text-[16px] leading-[1.45]")}><b className="font-semibold">Salom, Ibrohim! 👋</b><br />Sizga qanday yordam bera olaman?</p></div>
        <VoiceNote text={heard} />
        <span className="mx-auto mt-[56px]"><Orb size={114} active={listening} onClick={listening ? stop : start} label={listening ? "To‘xtatish" : "Gapirish"} rings={3} /></span>
        <b className="mt-[53px] text-center text-[24px] font-semibold tracking-[-0.04em]">{live || "Tinglayapman..."}</b>
        <span className="mx-auto mt-[17px]"><Waves count={38} height={40} gap={3.4} width={2.6} fade="both" tone="#5c9bff" moving={listening} /></span>
        <Btn look="soft" h={48} size={17} className="mb-[47px] mt-auto" onClick={() => { stop(); router.push("/m/p/65/1"); }}><span className="flex items-center gap-[14px]"><Square className="size-[16px]" fill="currentColor" strokeWidth={0} />To‘xtatish</span></Btn>
      </div>
    </Scr>
  );
}

export function VoiceAction() {
  const { addSection, newId, sections, toast } = useApp();
  const [answer, setAnswer] = useState<"" | "ha" | "yoq">("");
  const [lines, setLines] = useState<Line[]>([]);
  function add() {
    addSection({ id: newId("s"), type: "promo", label: "Aksiya banneri", hidden: false, data: { title: "Yangi kolleksiya", text: "Tanlangan modellarga −30% chegirma!", button: "Hozir xarid qiling" } }, sections.find((section) => section.type === "hero")?.id);
    setAnswer("ha");
    toast("success", "Aksiya banneri qo‘shildi");
  }
  return (
    <Scr>
      <ChatTop />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[14px] pb-[10px]">
        <Today /><VoiceNote />
        <div className="mt-[13px] flex shrink-0 gap-[8px]"><Bot size={36} /><p className={cn(bubble, "flex-1 px-[13px] py-[9px] text-[15px] leading-[1.52]")}>Ajoyib! Sizning so‘rovingizga asosan bosh qismga aksiya banneri qo‘shishni tavsiya qilaman.</p></div>
        <div className={cn(card, "ml-[8px] mt-[2px] shrink-0 px-[13px] pb-[15px] pt-[15px]")}>
          <div className="flex gap-[13px] px-[10px]"><Sparkles className="size-[30px] text-[#0a3cae]" strokeWidth={1.8} /><b className="text-[19px] font-semibold leading-[1.32] tracking-[-0.035em]">Bosh qismga aksiya<br />banneri qo‘shaymi?</b></div>
          <div className="relative mt-[13px] h-[170px] overflow-hidden rounded-[13px] bg-[linear-gradient(110deg,#0c2a6b,#1762b8)] text-white"><img src={ph("ai")} alt="" className="absolute bottom-0 right-0 h-full w-[56%] object-cover object-[60%_0]" style={{ maskImage: "linear-gradient(90deg,transparent 22%,black 46%)", WebkitMaskImage: "linear-gradient(90deg,transparent 22%,black 46%)" }} /><div className="absolute left-[19px] top-[19px]"><span className="inline-block rounded-full bg-[#bcd7ff] px-[10px] py-[3px] text-[11px] font-semibold text-[#0a3cae]">AKSIYA</span><b className="mt-[6px] block text-[20.500px] tracking-[-0.04em]">Yangi kolleksiya</b><p className="mt-[5px] text-[13px] leading-[1.35]">Tanlangan modellarga<br />−30% chegirma!</p><span className="mt-[10px] inline-flex h-[28px] items-center rounded-full bg-white px-[12px] text-[11.500px] font-semibold text-[#0b1233]">Hozir xarid qiling →</span></div></div>
          {answer ? <p className={cn("mt-[15px] rounded-[11px] px-[14px] py-[12px] text-[15px] font-medium", answer === "ha" ? "bg-[#dcf8e3] text-[#0c7a34]" : "bg-[#eaf0fb]")}>{answer === "ha" ? "Qo‘shildi. Saytda ko‘rishingiz mumkin." : "Yaxshi, banner qo‘shilmadi."}</p> : <div className="mt-[15px] flex gap-[9px]"><Btn icon={Check} h={46} size={17} onClick={add}>Ha, qo‘sh</Btn><Btn look="gray" icon={X} h={46} size={17} onClick={() => setAnswer("yoq")}>Yo‘q</Btn></div>}
        </div>
        <span className="mt-[9px] shrink-0 text-right text-[13px] text-[#46506c]">13:37</span>
        <Talk lines={lines} />
      </div>
      <ChatBar onSend={(text) => setLines((old) => [...old, { me: true, text }, { me: false, text: reply(text) }])} />
    </Scr>
  );
}

/* --------------------------------------------------------------- 66 yana */

const groups: { label: string; icon: IconType; items: [string, IconType, string][] }[] = [
  { label: "Biznes", icon: ChartNoAxesColumn, items: [["Mijozlar", Users, "/m/p/62/1"], ["Analitika", ChartNoAxesColumn, "/m/p/63/1"], ["Aksiyalar", Tag, "/m/p/81/1"]] },
  { label: "Sayt", icon: Monitor, items: [["Sozlamalar", Settings, "/m/p/66/2"], ["Domen", Globe, "/m/p/64/3"], ["Tillar", Languages, "/m/p/66/2"]] },
  { label: "Akkaunt", icon: User, items: [["Tarif va to‘lov", CreditCard, "/m/p/71/1"], ["Jamoa", Users, "/m/p/71/3"], ["Bildirishnomalar", Bell, "/m/p/66/3"]] },
  { label: "Yordam", icon: CircleQuestionMark, items: [["Yordam markazi", BookOpen, "/yordam"], ["Operator bilan aloqa", Headphones, "/m/p/65/1"]] },
];

export function MorePhone() {
  return (
    <Scr>
      <ShopTop live bell />
      <div className="scroll flex min-h-0 flex-1 flex-col gap-[9px] px-[17px] pb-[8px]">
        <Title size={24} className="-mb-[1px] mt-[2px]">Yana</Title>
        {groups.map(({ label, icon: Icon, items }) => <section key={label} className={cn(card, "shrink-0 overflow-hidden")}><h2 className="flex h-[30px] items-center gap-[14px] bg-[#e9f1ff] px-[14px] text-[15.500px] font-semibold"><Icon className="size-[20px] text-[#0a5cf0]" strokeWidth={1.9} />{label}</h2>{items.map(([name, Glyph, href]) => <Link key={name} href={href} className="ml-[21px] mr-[10px] flex h-[29.500px] items-center border-b border-[#e8eef8] text-[15px] last:border-0"><Glyph className="size-[20px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="ml-[23px] flex-1">{name}</span><Arrow /></Link>)}</section>)}
        <Link href="/kirish" className="mt-[3px] flex h-[42px] shrink-0 items-center gap-[15px] rounded-[13px] border border-[#ffc9cd] bg-[#fff0f1] px-[14px] text-[15.500px] font-semibold text-[#e0202c]"><LogOut className="size-[22px]" strokeWidth={1.9} />Chiqish</Link>
      </div>
      <Tabs active="more" badge={4} />
    </Scr>
  );
}

export function SettingsRows() {
  const [open, setOpen] = useState("");
  const { toast } = useApp();
  const [values, setValues] = useState<Record<string, string>>({ Aloqa: "+998 91 234 56 78", "Ish vaqti": "Dush–Yak,\n09:00 – 20:00", "Yetkazib berish": "Toshkent: 25 000 so‘m\nViloyatlar: 40 000 so‘m", "To‘lov usullari": "Click, Payme,\nUzum, Naqd", Tillar: "O‘zbek, Русский" });
  const rows: [string, string, IconType][] = [["Aloqa", "Telefon, Telegram, Email", Phone], ["Ish vaqti", "Do‘konning ish vaqti", Clock], ["Yetkazib berish", "Yetkazib berish shartlari", Truck], ["To‘lov usullari", "Qabul qilinadigan to‘lovlar", CreditCard], ["Tillar", "Sayt tillari", Languages]];
  return (
    <Scr>
      <div className="scroll flex min-h-0 flex-1 flex-col px-[15px]">
        <div className="phone-top"><Round href="/m/p/66/1" label="Orqaga" flat className="-ml-[4px]"><ArrowLeft className="size-[23px]" strokeWidth={2.2} /></Round></div>
        <Title size={26} className="mt-[7px] px-[2px]" sub="Saytingizning asosiy ma’lumotlarini boshqaring.">Sayt sozlamalari</Title>
        <div className="mt-[21px] flex flex-col gap-[9px]">
          {rows.map(([label, text, icon]) => (
            <div key={label} className={cn(card, "shrink-0 px-[11px]")}>
              <button type="button" aria-expanded={open === label} onClick={() => setOpen(open === label ? "" : label)} className="flex h-[65px] w-full items-center text-left"><Tile icon={icon} size={42} /><span className="ml-[10px] min-w-0 flex-1 whitespace-nowrap text-[12px] leading-[1.6] tracking-[-0.03em] text-[#36415f]"><b className="block text-[16px] font-semibold text-[#0b1233]">{label}</b>{text}</span><span className={cn("whitespace-pre text-right leading-[1.45] tracking-[-0.03em]", label === "Yetkazib berish" ? "text-[12.500px]" : "text-[14px]")}>{values[label]}</span><Arrow className={cn("ml-[8px] transition", open === label && "rotate-90")} /></button>
              {open === label ? <div className="pb-[12px]"><textarea aria-label={label} value={values[label]} rows={2} onChange={(event) => setValues({ ...values, [label]: event.target.value })} className="w-full resize-none rounded-[9px] border border-[#c3d4f0] px-[11px] py-[8px] text-[14.500px] outline-none focus:border-[#1769ff]" /><Btn h={38} size={14.5} className="mt-[8px]" onClick={() => { setOpen(""); toast("success", `${label} saqlandi`); }}>Saqlash</Btn></div> : null}
            </div>
          ))}
        </div>
      </div>
      <Tabs active="more" badge={4} />
    </Scr>
  );
}

export function NotifyPhone() {
  const [off, setOff] = useState<string[]>([]);
  const [linked, setLinked] = useState(false);
  const rows: [string, string, IconType][] = [["Yangi buyurtma", "Yangi buyurtma kelganda xabar berish", Bell], ["Mahsulot tugadi", "Omborda mahsulot qolganda xabar", Box], ["Kunlik hisobot (21:00)", "Har kuni savdo hisobotini yuborish", ChartNoAxesColumn], ["Telegram’ga ham yuborish", "Xabarlarni Telegram botga ham jo‘natish", Send]];
  return (
    <Scr>
      <div className="scroll flex min-h-0 flex-1 flex-col px-[14px]">
        <div className="phone-top"><Round href="/m/p/66/1" label="Orqaga" flat className="-ml-[4px]"><ArrowLeft className="size-[23px]" strokeWidth={2.2} /></Round></div>
        <Title size={26} className="mt-[7px] px-[4px]" sub="Qaysi holatlarda xabar olishni tanlang.">Bildirishnomalar</Title>
        <div className="mt-[21px] flex flex-col gap-[8px]">{rows.map(([label, text, icon]) => <div key={label} className={cn(card, "flex h-[65px] shrink-0 items-center px-[12px]")}><Tile icon={icon} size={42} /><span className="ml-[12px] min-w-0 flex-1 whitespace-nowrap text-[12.500px] leading-[1.6] tracking-[-0.03em] text-[#36415f]"><b className="block text-[16px] font-semibold text-[#0b1233]">{label}</b>{text}</span><Toggle on={!off.includes(label)} onChange={(next) => setOff(next ? off.filter((item) => item !== label) : [...off, label])} label={label} w={47} /></div>)}</div>
        <div className="mt-[25px] shrink-0 rounded-[14px] bg-[#e4eeff] px-[12px] pb-[13px] pt-[10px]"><div className="flex items-center gap-[16px]"><TelegramTile size={53} /><span className="text-[14px] leading-[1.45] text-[#1d2745]"><b className="mb-[3px] block text-[16px] font-semibold">Telegram bilan ulash</b>Xabarlarni o‘z Telegram hisobingizga olish uchun ulang.</span></div><Btn icon={linked ? Check : LinkIcon} h={45} size={17} className="mt-[15px]" onClick={() => setLinked(true)} href={linked ? undefined : "/kabinet/telegram"}>{linked ? "Ulangan" : "Ulash"}</Btn></div>
      </div>
      <Tabs active="more" badge={4} />
    </Scr>
  );
}

/* ------------------------------------------------------------ 67 holatlar */

export function EmptyProducts() {
  return (
    <Scr>
      <ShopTop live bell />
      <div className="flex min-h-0 flex-1 flex-col px-[17px]">
        <Title size={25} className="mt-[4px]" right={<FindFilter />}>Mahsulotlar</Title>
        <img src={ph("box")} alt="" className="mx-auto mt-[17px] h-[224px] w-[340px] shrink-0 object-contain mix-blend-multiply" />
        <h2 className="mt-[8px] text-center text-[29px] font-bold tracking-[-0.045em]">Hali mahsulot yo‘q</h2>
        <p className="mt-[8px] text-center text-[17px] leading-[1.5] text-[#46506c]">Birinchi mahsulotni 1 daqiqada<br />qo‘shing.</p>
        <Btn href="/m/p/60/1" icon={Camera} h={53} className="mt-[41px]">Kamera bilan qo‘shish</Btn>
        <Btn href="/m/p/77/3" look="soft" icon={Mic} h={51} className="mt-[17px] !text-[#0b1233] [&_svg]:text-[#0a5cf0]">Gapirib qo‘shish</Btn>
      </div>
      <Tabs active="products" badge={4} />
    </Scr>
  );
}

export function ConfirmSheet() {
  const { toast } = useApp();
  const [gone, setGone] = useState(false);
  const [note, setNote] = useState("Saqlandi ✓");
  const rows: [string, number, number, string][] = [["Ko‘ylak Elegant", 350000, 12, ph("o-dress")], ["Kostyum Classic", 780000, 5, ph("p-suit")]];
  return (
    <div className="relative h-full">
      <Scr dim><ShopTop live bell /><div className="px-[14px]"><Title size={25} className="mt-[4px] px-[3px]" right={<FindFilter />}>Mahsulotlar</Title><div className="mt-[16px] flex flex-col gap-[12px]">{rows.map(([name, price, count, image]) => <div key={name} className={cn(card, "flex h-[90px] items-center gap-[15px] px-[13px]")}><Thumb src={image} w={78} h={70} /><span className="flex-1 text-[15px] leading-[1.65]"><b className="block text-[16px] font-semibold">{name}</b><b className="block text-[15.500px]">{som(price)}</b>{count} dona</span><Toggle on label={name} w={44} /></div>)}</div></div></Scr>
      <Veil />
      <section className="phone absolute inset-x-0 bottom-0 top-[330px] z-40 flex flex-col rounded-t-[28px] bg-[#fcfdff] px-[17px]">
        <span className="mx-auto mt-[12px] h-[5px] w-[46px] rounded-full bg-[#a3acc2]" />
        <Round href="/m/p/55/2" label="Yopish" className="!absolute right-[13px] top-[20px]"><X className="size-[20px]" strokeWidth={2.2} /></Round>
        <span className="mx-auto mt-[21px] grid size-[68px] shrink-0 place-items-center rounded-[17px] bg-[#ffe0e2] text-[#e0202c]"><Trash2 className="size-[38px]" strokeWidth={1.9} /></span>
        <h2 className="mt-[13px] text-center text-[24px] font-bold tracking-[-0.045em]">{gone ? "Bo‘lim o‘chirildi" : "Bo‘limni o‘chirasizmi?"}</h2>
        <p className="mt-[5px] text-center text-[16px] text-[#46506c]">Buni orqaga qaytarish mumkin.</p>
        <Btn look="red" icon={gone ? RotateCw : Trash2} h={51} size={17.5} className="mt-[26px]" onClick={() => { setGone(!gone); setNote(gone ? "Qaytarildi ✓" : "O‘chirildi ✓"); toast("info", gone ? "Bo‘lim qaytarildi" : "Bo‘lim o‘chirildi"); }}>{gone ? "Orqaga qaytarish" : "O‘chirish"}</Btn>
        <Btn look="gray" href="/m/p/55/2" h={51} size={17} className="mt-[17px]">Bekor qilish</Btn>
        {note ? <div role="status" className="mb-[33px] mt-auto flex h-[56px] shrink-0 items-center gap-[12px] rounded-[12px] bg-[#078a36] px-[14px] text-[17px] text-white"><span className="grid size-[29px] place-items-center rounded-full bg-white text-[#078a36]"><Check className="size-[18px]" strokeWidth={3} /></span>{note}<button type="button" aria-label="Yopish" onClick={() => setNote("")} className="ml-auto"><X className="size-[21px]" /></button></div> : null}
      </section>
      <FadeHome />
    </div>
  );
}

export function OfflinePhone() {
  const { toast } = useApp();
  const retry = () => (navigator.onLine ? toast("success", "Internet bor. O‘zgarishlar yuborildi") : toast("error", "Internet hali ulanmadi"));
  return (
    <Scr>
      <ShopTop live bell />
      <div className="flex min-h-0 flex-1 flex-col px-[14px]">
        <Title size={25} className="mt-[4px] px-[3px]" right={<FindFilter />}>Mahsulotlar</Title>
        <div className="mt-[16px] flex h-[83px] shrink-0 items-center gap-[20px] rounded-[13px] bg-[#ffe6e8] px-[21px] text-[#d8202c]"><WifiOff className="size-[38px] shrink-0" strokeWidth={2.1} /><b className="whitespace-nowrap text-[17px] font-medium leading-[1.48]">Internet yo‘q — o‘zgarishlar<br />telefoningizda saqlanmoqda.</b></div>
        {[0, 1, 2].map((row) => <div key={row} className={cn(card, "flex h-[92px] shrink-0 items-center gap-[17px] px-[13px]", row ? "mt-[9px]" : "mt-[15px]")}><span className="size-[73px] animate-pulse rounded-[10px] bg-[#d3dfF3]" /><span className="flex flex-1 flex-col gap-[12px]"><span className="h-[14px] w-[150px] animate-pulse rounded-full bg-[#dae3f3]" /><span className="h-[12px] w-[102px] animate-pulse rounded-full bg-[#dae3f3]" /><span className="h-[12px] w-[80px] animate-pulse rounded-full bg-[#dae3f3]" /></span><span className="h-[22px] w-[47px] animate-pulse rounded-full bg-[#dae3f3]" /></div>)}
        <Btn onClick={retry} icon={RotateCw} h={51} className="mt-[49px]">Qayta urinish</Btn>
      </div>
      <Tabs active="products" badge={4} />
    </Scr>
  );
}

/* ------------------------------------------------------- 68 ommaviy sahifa */

export function PublicHomePhone() {
  const steps: [string, string, IconType][] = [["Shablon tanlang", "Sizga mos dizaynni tanlang.", CreditCard], ["Ma’lumotlarni kiriting", "Mahsulot, narx va aloqa ma’lumotlarini qo‘shing.", Pencil], ["Saytni chop eting", "Saytingiz tayyor — havola bilan ulashing.", Globe]];
  return (
    <Scr>
      <BrandTop menu size={19} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[22px] pb-[16px]">
        <h1 className="mt-[12px] shrink-0 whitespace-nowrap text-[33px] font-bold leading-[1.16] tracking-[-0.05em]">Biznesingiz uchun<br />sayt — <span className="relative text-[#0a63ff]">10 daqiqada<svg viewBox="0 0 120 10" className="absolute -bottom-[7px] right-0 w-[96px]" fill="none" aria-hidden><path d="M3 7C30 2 80 1 117 4" stroke="#2a86ff" strokeWidth="3.500" strokeLinecap="round" /></svg></span></h1>
        <p className="mt-[16px] shrink-0 text-[15.500px] leading-[1.35] text-[#46506c]">Do‘kon, kafe, klinika yoki xizmat biznesingiz uchun zamonaviy saytni kod yozmasdan, o‘zingiz <span className="text-[#0b1233]">yarating.</span></p>
        <Btn href="/m/p/52/1" icon={Rocket} after={ArrowRight} h={42} size={17.5} className="mt-[17px]">Bepul boshlash</Btn>
        <Btn href="/m/p/68/2" look="line" icon={LayoutGrid} h={39} size={16} className="mt-[10px] !text-[#0b1233] [&_svg]:text-[#0a5cf0]">Shablonlarni ko‘rish</Btn>
        <img src={ph("laptop")} alt="" className="-mx-[14px] mt-[10px] h-[236px] shrink-0 object-fill" style={{ width: 374, maxWidth: "none" }} />
        <div className="relative mt-[14px] shrink-0"><span className="absolute left-[14px] top-[30px] h-[108px] border-l-[1.500px] border-dashed border-[#9cbdf9]" />{steps.map(([label, text, icon], index) => <div key={label} className="relative flex h-[60px] items-center"><span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-[#0a63ff] text-[15px] font-semibold text-white">{index + 1}</span><span className={cn(card, "ml-[12px] flex h-[53px] min-w-0 flex-1 items-center justify-between rounded-[11px] px-[9px] !shadow-none")}><span className="whitespace-nowrap text-[12px] leading-[1.6] tracking-[-0.035em] text-[#36415f]"><b className="block text-[15.500px] font-semibold text-[#0b1233]">{label}</b>{text}</span><Tile icon={icon} size={37} className="-mr-[3px] -ml-[3px]" /></span></div>)}</div>
      </div>
    </Scr>
  );
}

const templates: { name: string; kind: string; tag: string; image: string; href: string }[] = [
  { name: "Moda Store", kind: "kiyim", tag: "Kiyim do‘koni", image: ph("t-moda"), href: "/s/moda-uz" },
  { name: "Aroma Shop", kind: "atir", tag: "Atir va kosmetika", image: ph("t-aroma"), href: "/shablonlar" },
  { name: "CoffeeLab", kind: "kafe", tag: "Kafe / Restoran", image: ph("t-coffee"), href: "/shablonlar" },
  { name: "DentaCare", kind: "klinika", tag: "Klinika", image: ph("t-denta"), href: "/shablonlar" },
];

export function PublicTemplatesPhone() {
  const router = useRouter();
  const { patchOnboarding } = useApp();
  const [kind, setKind] = useState("all");
  const shown = templates.filter((item) => kind === "all" || item.kind === kind);
  const kinds = [["all", "Hammasi"], ["kiyim", "Kiyim"], ["atir", "Atir"], ["kafe", "Kafe"], ["klinika", "Klinika"], ["salon", "Salon"]];
  return (
    <Scr>
      <BrandTop menu size={19} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[15px] pb-[20px]">
        <Title size={28} className="mt-[6px] px-[6px]" sub={<span className="-mt-[3px] block text-[15.500px]">Biznesingizga mos tayyor dizaynlar.</span>}>Shablonlar</Title>
        <div className="mt-[17px] flex shrink-0 justify-between px-[5px]">{kinds.map(([id, label]) => <button key={id} type="button" onClick={() => setKind(id)} className={cn("h-[32px] rounded-[9px] border px-[11px] text-[13.500px] font-medium", kind === id ? "border-transparent bg-primary text-white" : "border-[#dfe7f5] bg-white")}>{label}</button>)}</div>
        <div className="mt-[17px] flex flex-col gap-[14px]">
          {shown.map((item) => <div key={item.name} className={cn(card, "flex h-[142px] shrink-0 items-center gap-[17px] px-[9px]")}><img src={item.image} alt="" className="h-[126px] w-[184px] shrink-0 rounded-[10px] object-cover" /><div className="min-w-0 flex-1"><b className="text-[18px] font-semibold tracking-[-0.04em]">{item.name}</b><Tag2 className="mt-[5px] !h-[24px] !px-[7px] !text-[12.500px]"><Tag className="size-[14px]" />{item.tag}</Tag2><div className="mt-[22px] flex gap-[6px]"><Btn href={item.href} look="pale" icon={Eye} iconSize={16} h={32} size={13} className="!gap-[5px] !border-[#bcd2fb]">Ko‘rish</Btn><Btn h={32} size={13} onClick={() => { patchOnboarding({ niche: item.kind as "kiyim", template: item.name }); router.push("/m/p/53/1"); }}>Tanlash</Btn></div></div></div>)}
          {shown.length ? null : <p className="py-[50px] text-center text-[15px] text-[#5d6a89]">Bu soha uchun shablon tayyorlanmoqda</p>}
        </div>
      </div>
    </Scr>
  );
}

const price: Record<PlanId, number> = { start: 89000, biznes: 720000, pro: 1490000 };

export function PublicPricingPhone() {
  const router = useRouter();
  const { setPlan } = useApp();
  const [year, setYear] = useState("oy");
  const [ask, setAsk] = useState(-1);
  const plans: { id: PlanId; name: string; text: string; icon: IconType; tone: "green" | "blue"; list: string[] }[] = [
    { id: "start", name: "Start", text: "Yangi boshlovchilar uchun", icon: Sprout, tone: "green", list: ["1 ta sayt", "10 ta mahsulot", "Asosiy shablonlar", "Sayt Studio subdomeni"] },
    { id: "biznes", name: "Biznes", text: "O‘sayotgan bizneslar uchun", icon: Crown, tone: "blue", list: ["3 ta sayt", "Cheksiz mahsulot", "Premium shablonlar", "O‘z domenini ulash", "Analitika va sotuvlar hisoboti"] },
    { id: "pro", name: "Pro", text: "Katta bizneslar uchun", icon: Zap, tone: "blue", list: ["Cheksiz saytlar", "Cheksiz mahsulot", "Jamoa (3+ operator)", "Kengaytirilgan analitika", "Priority qo‘llab-quvvatlash"] },
  ];
  const faq = [["Saytni yaratish uchun dasturlash bilimi kerakmi?", "Yo‘q. Shablonni tanlaysiz, matn va rasmlarni almashtirasiz."], ["O‘z domenimni ulay olamanmi?", "Ha, Biznes va Pro tariflarida o‘z domeningizni ulaysiz."]];
  return (
    <Scr>
      <BrandTop menu size={19} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[12px] pb-[26px]">
        <Title size={25} className="mt-[1px] px-[8px]" sub={<span className="-mt-[2px] block">Ehtiyojingizga mos tarifni tanlang.</span>}>Tariflar</Title>
        <div className="mx-[8px] mt-[15px] flex h-[37px] shrink-0 rounded-[11px] border border-[#dfe7f5] bg-white p-[3px] text-[15px] font-medium">{[["oy", "Oylik"], ["yil", "Yillik"]].map(([id, label]) => <button key={id} type="button" onClick={() => setYear(id)} className={cn("flex flex-1 items-center justify-center gap-[9px] rounded-[9px]", year === id && "bg-primary text-white")}>{label}{id === "yil" ? <span className="rounded-[7px] bg-[#dcf8e3] px-[7px] py-[2px] text-[12.500px] text-[#0c7a34]">-20%</span> : null}</button>)}</div>
        <div className="mt-[17px] flex flex-col gap-[10px]">
          {plans.map((plan) => <div key={plan.id} className={cn(card, "relative shrink-0 px-[12px] pb-[9px] pt-[7px]", plan.id === "biznes" && "!border-[1.800px] !border-[#1769ff]")}>
            <div className="flex items-start gap-[14px]"><Tile icon={plan.icon} tone={plan.tone} size={38} className="mt-[2px]" /><span className="flex-1 whitespace-nowrap text-[12px] leading-[1.55] tracking-[-0.03em] text-[#36415f]"><b className="flex items-center gap-[10px] text-[17px] font-semibold text-[#0b1233]">{plan.name}{plan.id === "biznes" ? <span className="rounded-full bg-[#0a63ff] px-[9px] py-[1px] text-[11.500px] font-medium text-white">Ommabop</span> : null}</b>{plan.text}</span><b className="whitespace-nowrap pt-[7px] text-[16px] tracking-[-0.04em]">{som(Math.round(price[plan.id] * (year === "yil" ? 0.8 : 1)))} <span className="text-[12px] font-normal text-[#46506c]">/ oy</span></b></div>
            <ul className="mt-[3px] pl-[6px] text-[12.500px] leading-[1.4] tracking-[-0.02em]">{plan.list.map((item) => <li key={item} className="flex items-center gap-[14px]"><Check className="size-[14px] text-[#0f9a3a]" strokeWidth={3} />{item}</li>)}</ul>
            <Btn look={plan.id === "biznes" ? "primary" : "line"} h={32} size={15} className="!absolute right-[13px] top-1/2 mt-[-2px] !w-[115px]" onClick={() => { setPlan(plan.id); router.push("/m/p/52/1"); }}>Tanlash</Btn>
          </div>)}
        </div>
        <b className="mt-[23px] shrink-0 px-[6px] text-[18px] font-semibold tracking-[-0.04em]">Tez-tez so‘raladigan savollar</b>
        {faq.map(([question, answer], index) => <div key={question} className={cn(card, "shrink-0", index ? "mt-[7px]" : "mt-[12px]")}><button type="button" aria-expanded={ask === index} onClick={() => setAsk(ask === index ? -1 : index)} className="flex h-[42px] w-full items-center justify-between px-[14px] text-left text-[14px] font-medium tracking-[-0.03em]">{question}<ChevronDown className={cn("size-[19px] shrink-0 transition", ask === index && "rotate-180")} /></button>{ask === index ? <p className="px-[14px] pb-[12px] text-[14px] text-[#46506c]">{answer}</p> : null}</div>)}
      </div>
    </Scr>
  );
}

/* ------------------------------------------------------------ 69 saytlarim */

export function SiteListPhone() {
  const sites: { name: string; url: string; image: string; live: boolean }[] = [{ name: "ModaUZ", url: "moda-uz.saytstudio.uz", image: ph("s-moda"), live: true }, { name: "CoffeeLab", url: "coffeelab.saytstudio.uz", image: ph("s-coffee"), live: false }, { name: "DentaCare", url: "dentacare.saytstudio.uz", image: ph("s-denta"), live: true }];
  return (
    <Scr>
      <BrandTop bell menu size={19} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[14px] pb-[18px]">
        <Title size={29} className="mt-[14px] px-[5px]" sub={<span className="-mt-[2px] block text-[15.500px]">Barcha yaratgan saytlaringiz shu yerda.</span>}>Saytlarim</Title>
        <div className="mt-[21px] flex flex-col gap-[11px]">{sites.map((site) => <div key={site.name} className={cn(card, "flex h-[161px] shrink-0 items-center gap-[17px] px-[10px]")}><img src={site.image} alt="" className="h-[134px] w-[153px] shrink-0 rounded-[11px] object-cover" /><div className="min-w-0 flex-1"><b className="text-[18.500px] font-semibold tracking-[-0.04em]">{site.name}</b><span className="mt-[2px] flex items-center gap-[6px] whitespace-nowrap text-[13.500px]"><LinkIcon className="size-[15px] text-[#0a5cf0]" />{site.url}</span><Tag2 tone={site.live ? "green" : "amber"} className="mt-[9px] !text-[14px]">{site.live ? <Check className="size-[15px]" strokeWidth={2.6} /> : <FileText className="size-[16px]" />}{site.live ? "Chop etilgan" : "Qoralama"}</Tag2><div className="mt-[11px] flex gap-[8px]"><Btn href="/m/p/55/1" look="line" icon={Pencil} iconSize={17} h={36} size={15} className="!gap-[7px]">Tahrirlash</Btn><Link href="/m/p/64/1" aria-label="Yana" className={cn(card, "grid h-[36px] w-[38px] shrink-0 place-items-center !rounded-[10px]")}><Ellipsis className="size-[20px]" /></Link></div></div></div>)}</div>
        <Link href="/m/p/53/1" className="mt-[13px] flex h-[67px] shrink-0 items-center justify-center gap-[15px] rounded-[13px] border-[1.500px] border-dashed border-[#8db5ff] bg-[#f6faff] text-[18px] font-medium text-[#0a52d6]"><Plus className="size-[22px]" strokeWidth={2.2} />Yangi sayt</Link>
      </div>
    </Scr>
  );
}

export function BuildingPhone() {
  const [done, setDone] = useState(80);
  useEffect(() => { const timer = window.setInterval(() => setDone((value) => Math.min(100, value + 1)), 900); return () => window.clearInterval(timer); }, []);
  const steps = ["Ma’lumotlar tahlil qilindi", "Dizayn tanlandi", "Sahifalar yaratilmoqda", "Saytni yakuniy sozlash..."];
  return (
    <Scr>
      <BrandTop back="/m/p/53/3" size={18.5} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[18px]">
        <img src={ph("launch")} alt="" className="mx-auto mt-[6px] h-[226px] w-[344px] shrink-0 object-contain mix-blend-multiply" />
        <h1 className="mt-[7px] text-center text-[32px] font-bold leading-[1.22] tracking-[-0.05em]">{done < 100 ? <>Saytingiz<br />tayyorlanmoqda...</> : <>Saytingiz<br />tayyor!</>}</h1>
        <p className="mt-[8px] text-center text-[16px] leading-[1.35] text-[#46506c]">AI yordamida saytingiz tayyorlanmoqda.<br />Iltimos, biroz kuting.</p>
        <ul className={cn(card, "mt-[16px] shrink-0 px-[21px] py-[2px]")}>{steps.map((step, index) => <li key={step} className="flex h-[38px] items-center gap-[17px] border-b border-[#e8eef8] text-[16px] last:border-0">{index < 3 || done === 100 ? <OkDot size={25} /> : <span className="size-[25px] animate-spin rounded-full border-[4px] border-dotted border-[#2a74ff] [animation-duration:3s]" />}{step}</li>)}</ul>
        <div className="mt-[21px] flex shrink-0 justify-between text-[16.500px] font-semibold">Tayyorlik: {done}%<span className="text-[#0a5cf0]">{done}%</span></div>
        <Bar value={done} h={17} className="mt-[8px] shrink-0" />
        {done < 100 ? <p className="mt-[18px] flex h-[47px] shrink-0 items-center gap-[13px] whitespace-nowrap rounded-[12px] bg-[#e8f0fe] px-[15px] text-[13.500px] text-[#1d2745]"><Info className="size-[21px] text-[#0a5cf0]" strokeWidth={1.8} />Odatda bu jarayon 30–60 soniya davom etadi.</p> : <Btn href="/m/p/69/3" after={ArrowRight} h={49} className="mt-[18px]">Saytni ko‘rish</Btn>}
      </div>
    </Scr>
  );
}

export function PreviewPhone() {
  const [desk, setDesk] = useState(true);
  const perks: [string, string, IconType][] = [["Tez yetkazib berish", "(1–2 kun)", Truck], ["Sifat kafolati", "100% original", ShieldCheck], ["Qulay to‘lov", "Click, Payme, Uzum", CreditCard]];
  const hero = (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(100deg,#2c3443,#3a4558_60%,#333c4d)] text-white">
      <img src={ph("noir")} alt="" className="absolute bottom-0 right-0 h-full w-[57%] object-cover object-[60%_100%]" style={{ maskImage: "linear-gradient(90deg,transparent 22%,black 46%)", WebkitMaskImage: "linear-gradient(90deg,transparent 22%,black 46%)" }} />
      <div className="absolute inset-x-0 top-0 h-[40px] bg-[#333d4e]" />
    </div>
  );
  return (
    <Scr>
      <div className="phone-top flex h-[60px] shrink-0 items-center gap-[10px] px-[12px]"><Round href="/m/p/69/1" label="Orqaga" flat><ArrowLeft className="size-[23px]" strokeWidth={2.2} /></Round><span className="text-[14px] leading-[1.5] text-[#46506c]"><b className="block text-[18px] font-semibold tracking-[-0.04em] text-[#0b1233]">Ko‘rish rejimi</b>Saytingiz mijozlar ko‘radigan ko‘rinishda.</span></div>
      <div className="scroll flex min-h-0 flex-1 flex-col">
        <div className="relative h-[258px] shrink-0 overflow-hidden rounded-[13px]">{hero}
          <div className="absolute inset-x-0 top-0 flex h-[46px] items-center pl-[29px] pr-[19px] text-[9.500px] font-medium text-white"><b className="text-[16px] tracking-[-0.03em]">ModaUZ</b><span className="ml-auto flex items-center gap-[16px] whitespace-nowrap">Bosh sahifa<span>Kolleksiya</span><span>Aksiyalar</span><ShoppingCart className="size-[17px]" /></span></div>
          <div className="absolute left-[29px] top-[67px] text-white"><b className="text-[30px] leading-[1.18] tracking-[-0.045em]">Yangi<br />kolleksiya</b><p className="mt-[7px] text-[13.500px] leading-[1.25]">Zamonaviy va sifatli kiyimlar<br />endilikda siz uchun.</p><Link href="/s/moda-uz" className="mt-[16px] inline-flex h-[30px] items-center rounded-full bg-white px-[15px] text-[12.500px] font-medium text-[#0b1233]">Kolleksiyani ko‘rish →</Link></div>
        </div>
        <div className="mt-[12px] grid shrink-0 grid-cols-3 text-center text-[11.500px] leading-[1.35] tracking-[-0.03em]">{perks.map(([label, text, Icon]) => <span key={label}><Icon className="mx-auto mb-[7px] size-[23px]" strokeWidth={1.8} /><b className="block font-semibold">{label}</b>{text}</span>)}</div>
        <div className="mt-[17px] flex shrink-0 items-center justify-between border-t border-[#e8eef8] px-[19px] pt-[13px]"><b className="text-[17.500px] font-semibold tracking-[-0.04em]">Mashhur mahsulotlar</b><Link href="/s/moda-uz" className="text-[12px] font-medium text-[#0a5cf0]">Barchasini ko‘rish →</Link></div>
        <div className="mt-[8px] grid shrink-0 grid-cols-3 gap-[12px] px-[19px] pb-[10px]">{["m-dress", "m-coat", "m-bag"].map((item) => <span key={item} className="relative"><img src={ph(item)} alt="" className="h-[106px] w-full rounded-[11px] object-cover" /><span className="absolute right-[3px] top-[4px] grid size-[29px] place-items-center rounded-full bg-white"><Heart className="size-[17px]" /></span></span>)}</div>
      </div>
      <div className="relative z-10 -mt-[26px] shrink-0 rounded-t-[18px] bg-[#fbfcff] px-[18px] pt-[14px] shadow-[0_-5px_18px_rgba(40,80,170,0.08)]">
        <div className="flex items-center justify-between text-[15.500px] font-medium">Kompyuterda qanday ko‘rinadi<Toggle on={desk} onChange={setDesk} label="Kompyuter ko‘rinishi" w={45} /></div>
        <div className={cn("flex items-end justify-center overflow-hidden transition-[height]", desk ? "h-[90px]" : "h-[8px]")}><span className="mb-[28px] mr-[28px] grid size-[35px] place-items-center rounded-[9px] bg-white shadow-[0_2px_8px_rgba(40,80,170,0.12)]"><Monitor className="size-[19px]" /></span><span className="relative h-[81px] w-[170px] overflow-hidden rounded-t-[9px] border-[4px] border-b-0 border-[#10131a]">{hero}<b className="absolute left-[14px] top-[26px] text-[13px] leading-[1.2] text-white">Yangi<br />kolleksiya</b></span></div>
      </div>
      <div className="mx-[21px] mb-[24px] mt-[6px] flex h-[47px] shrink-0 items-center rounded-full border border-[#cddbf5] bg-white text-[15px] font-medium text-[#0a3cae] shadow-[0_3px_12px_rgba(40,80,170,0.1)]"><Link href="/s/moda-uz" className="flex flex-1 items-center justify-center gap-[9px]"><Eye className="size-[22px]" />Ko‘rish rejimi</Link><Link href="/m/p/55/1" className="flex flex-1 items-center justify-center gap-[9px] border-l border-[#d6e2f7]"><Pencil className="size-[19px]" />Tahrirga qaytish</Link></div>
    </Scr>
  );
}

/* ------------------------------------------------------------ 70 sahifalar */

const pages: [string, string, IconType][] = [["Bosh sahifa", "/", House], ["Katalog", "/katalog", LayoutGrid], ["Biz haqimizda", "/biz-haqimizda", Info], ["Aloqa", "/aloqa", Phone], ["Savat", "/savat", ShoppingCart]];

export function PagesPhone({ dim }: { dim?: boolean }) {
  const { toast } = useApp();
  const [off, setOff] = useState(["Savat"]);
  return (
    <Scr dim={dim}>
      <BrandTop bell menu size={18.5} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[15px]">
        <Title size={30} className="mt-[17px] px-[6px]" sub={<span className="-mt-[2px] block text-[16px]">Saytingizdagi sahifalarni boshqaring.</span>}>Sahifalar</Title>
        <div className="mt-[20px] flex flex-col gap-[10px]">{pages.map(([label, url, icon]) => <div key={label} className={cn(card, "flex h-[85px] shrink-0 items-center px-[14px]")}><Tile icon={icon} size={53} /><span className="ml-[11px] flex-1 text-[15px] leading-[1.7]"><b className="block text-[18px] font-semibold tracking-[-0.04em]">{label}</b>{url}</span><Link href="/m/p/70/2" aria-label={`${label} sozlamalari`} className="mr-[35px]"><Ellipsis className="size-[24px]" strokeWidth={2.4} /></Link><span className="flex w-[64px] flex-col items-center gap-[6px] text-[14px] text-[#46506c]"><Toggle on={!off.includes(label)} onChange={(next) => setOff(next ? off.filter((item) => item !== label) : [...off, label])} label={`${label} menyuda`} w={49} />Menyuda</span></div>)}</div>
        <Foot className="pb-[46px]"><Btn icon={Plus} h={49} onClick={() => toast("info", "Yangi sahifa: “Biz haqimizda” kabi nom bering")} href="/m/p/70/2">Sahifa qo‘shish</Btn></Foot>
      </div>
    </Scr>
  );
}

export function PageSettingsPhone() {
  const router = useRouter();
  const { toast } = useApp();
  const [name, setName] = useState("Biz haqimizda");
  const [slug, setSlug] = useState("biz-haqimizda");
  const [menu, setMenu] = useState(true);
  return (
    <div className="relative h-full">
      <PagesPhone dim /><Veil />
      <Sheet top={200} title="Sahifa sozlamalari" size={24} close="/m/p/70/1" className="phone">
        <div className="scroll flex min-h-0 flex-1 flex-col">
          <In label="Nomi" h={38} value={name} onChange={setName} className="mt-[13px]" size={16} />
          <span className="mt-[12px] text-[14.500px] font-semibold">Havola (URL)</span><label className="mt-[7px] flex h-[38px] shrink-0 items-center overflow-hidden rounded-[10px] border border-[#d5dff0] bg-white text-[15.500px]"><span className="grid h-full place-items-center bg-[#eaf1fe] px-[14px]">moda-uz.saytstudio.uz/</span><input value={slug} aria-label="Havola" onChange={(event) => setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} className="h-full min-w-0 flex-1 px-[13px] outline-none" /></label>
          <div className={cn(card, "mt-[11px] flex h-[63px] shrink-0 items-center justify-between px-[13px] !shadow-none")}><span className="text-[13.500px] leading-[1.55] text-[#46506c]"><b className="block text-[15.500px] font-semibold text-[#0b1233]">Menyuda ko‘rsatish</b>Bu sahifa sayt menyusida ko‘rinadi.</span><Toggle on={menu} onChange={setMenu} label="Menyuda ko‘rsatish" w={49} /></div>
          <b className="mt-[16px] flex items-center justify-between text-[16px] font-semibold">Google’da ko‘rinishi<Info className="size-[23px]" strokeWidth={1.7} /></b>
          <div className={cn(card, "mt-[8px] shrink-0 px-[18px] pb-[10px] pt-[11px] !shadow-none")}><span className="flex items-center gap-[12px] text-[14.500px]"><GoogleIcon className="size-[23px]" />moda-uz.saytstudio.uz › {slug}</span><b className="mt-[3px] block text-[18px] font-medium text-[#0a52e0]">{name} — ModaUZ</b><p className="mt-[3px] line-clamp-2 text-[14.500px] leading-[1.45] text-[#46506c]">ModaUZ — zamonaviy va sifatli kiyimlar do‘koni. {name}, qadriyatlarimiz va jamoamiz haqida batafsil.</p></div>
          <p className="mt-[10px] flex shrink-0 items-center gap-[12px] rounded-[12px] bg-[#e6effe] px-[17px] py-[8px] text-[13px] leading-[1.4]"><Info className="size-[23px] shrink-0 text-[#0a5cf0]" strokeWidth={1.8} />Bu sahifa Google’da shunday nom va tavsif bilan ko‘rinadi. Qisqa va aniq nom yozing.</p>
          <Foot className="pb-[42px]"><Btn icon={Check} h={48} onClick={() => { toast("success", "Sahifa saqlandi"); router.push("/m/p/70/1"); }}>Saqlash</Btn></Foot>
        </div>
      </Sheet>
      <FadeHome />
    </div>
  );
}

export const gallery = ["/design/p/blazer.jpg", ph("pink"), "/design/p/bag.jpg", "/design/p/folded.jpg", "/design/p/sneakers.jpg", "/design/p/perfume.jpg", "/design/p/rack.jpg", "/design/p/fabric.jpg", "/design/p/cotton.jpg"];

export function MediaPhone() {
  const router = useRouter();
  const { toast } = useApp();
  const [tab, setTab] = useState("my");
  const [own, setOwn] = useState<string[]>([]);
  const [pick, setPick] = useState([ph("pink")]);
  const list = tab === "my" ? [...own, ...gallery] : [...gallery].reverse();
  const add = (event: React.ChangeEvent<HTMLInputElement>) => { const files = [...(event.target.files ?? [])].map((file) => URL.createObjectURL(file)); setOwn([...files, ...own]); };
  return (
    <Scr>
      <BrandTop back="/m/p/55/1" size={18.5} />
      <div className="flex min-h-0 flex-1 flex-col px-[14px]">
        <Title size={26} className="mt-[6px] px-[4px]" sub={<span className="-mt-[2px] block">Saytingiz uchun rasm tanlang yoki yuklang.</span>}>Rasmlar</Title>
        <Seg className="mx-[3px] mt-[16px] !bg-white" h={39} value={tab} onChange={setTab} items={[{ id: "my", label: "Mening rasmlarim" }, { id: "free", label: "Bepul rasmlar" }]} />
        <div className="mt-[18px] flex shrink-0 gap-[11px] px-[3px]">{([["Kamera", Camera], ["Galereya", ImageIcon]] as [string, IconType][]).map(([label, Icon]) => <label key={label} className={cn(card, "flex h-[49px] flex-1 cursor-pointer items-center justify-center gap-[12px] text-[16.500px] font-medium")}><input type="file" accept="image/*" multiple capture={label === "Kamera" ? "environment" : undefined} className="sr-only" onChange={add} /><Icon className="size-[25px] text-[#0a5cf0]" strokeWidth={1.8} />{label}</label>)}</div>
        <div className="scroll mt-[25px] grid min-h-0 grid-cols-3 gap-[9px] px-[3px] pt-[3px]">{list.map((src) => { const on = pick.includes(src); return <button key={src} type="button" aria-pressed={on} aria-label="Rasm" onClick={() => setPick(on ? pick.filter((item) => item !== src) : [...pick, src])} className={cn("relative h-[121px] overflow-hidden rounded-[11px]", on && "outline outline-[3px] outline-[#1769ff]")}><img src={src} alt="" className="size-full object-cover" />{on ? <OkDot size={26} tone="#0a63ff" className="absolute right-[6px] top-[6px] border-[1.500px] border-white" /> : null}</button>; })}</div>
        <Foot className="px-[3px] pb-[44px]"><Btn icon={Check} disabled={!pick.length} h={48} onClick={() => { toast("success", `${pick.length} ta rasm tanlandi`); router.push("/m/p/56/1"); }}>Tanlash ({pick.length})</Btn></Foot>
      </div>
    </Scr>
  );
}

/* ---------------------------------------------------------------- 71 tarif */

export function BillingPhone() {
  const { account, toast } = useApp();
  const [pay, setPay] = useState("Click");
  const methods: [string, React.ReactNode][] = [["Click", <svg key="c" viewBox="0 0 16 16" className="size-[31px]"><circle cx="8" cy="8" r="5.400" fill="none" stroke="#0a63ff" strokeWidth="4" /></svg>], ["Payme", <span key="p" className="rounded-[7px] bg-[#1fbfae] px-[8px] py-[3px] text-[14px] font-bold text-white">Payme</span>], ["Uzum", <span key="u" className="grid size-[33px] place-items-center rounded-[10px] bg-[#6d10f5] text-[20px] font-bold text-white">U</span>]];
  const names = { start: "Start", biznes: "Biznes", pro: "Pro" };
  const history: [string, string, number][] = [["Biznes (1 oy)", "10-dek, 2026", 720000], ["Biznes (1 oy)", "10-noy, 2026", 720000], ["Start (1 oy)", "10-okt, 2026", 89000]];
  function receipt([name, day, sum]: [string, string, number]) {
    const url = URL.createObjectURL(new Blob([`Sayt Studio\nTo'lov cheki\n\nTarif: ${name}\nSana: ${day}\nSumma: ${som(sum)}\n`], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = `chek-${day.slice(0, 6)}.txt`; link.click(); URL.revokeObjectURL(url);
  }
  return (
    <Scr>
      <BrandTop back="/m/p/66/1" bell menu size={18} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[15px] pb-[20px]">
        <Title size={27} className="mt-[7px] px-[6px]" sub={<span className="-mt-[2px] block">Tarifingiz va to‘lov ma’lumotlarini boshqaring.</span>}>Tarif va to‘lov</Title>
        <div className={cn(card, "mt-[16px] shrink-0 overflow-hidden")}><div className="flex items-start gap-[15px] bg-[#f3f8ff] px-[15px] pb-[9px] pt-[11px]"><Tile icon={Crown} size={48} /><span className="flex-1 whitespace-nowrap text-[14px] leading-[1.45]"><b className="block text-[21px] leading-[1.15] tracking-[-0.04em]">{names[account.plan]}</b>Joriy tarif<span className="block text-[#36415f]">Keyingi yangilanish: 10-yan, 2027</span></span><Tag2 tone="green" className="mt-[5px]">Faol</Tag2></div>{([["Mahsulotlar", "", "24 / 200", 14, Layers], ["Rasmlar", "(saqlash)", "1.2 GB / 5 GB", 28, ImageIcon]] as [string, string, string, number, IconType][]).map(([label, small, value, part, Icon]) => <div key={label} className="flex h-[56px] items-center gap-[15px] px-[15px]"><Icon className="size-[25px] text-[#1d2745]" strokeWidth={1.7} /><span className="flex-1 text-[14px]"><span className="flex justify-between font-medium"><span>{label} <span className="font-normal text-[#46506c]">{small}</span></span>{value}</span><Bar value={part} h={11} className="mt-[6px]" /></span></div>)}</div>
        <b className="mt-[17px] shrink-0 px-[4px] text-[17.500px] font-semibold tracking-[-0.04em]">To‘lov usuli</b><p className="mt-[2px] shrink-0 px-[4px] text-[13.500px] text-[#46506c]">To‘lovni xavfsiz va qulay usulda amalga oshiring.</p>
        <div className="mt-[11px] grid shrink-0 grid-cols-3 gap-[9px]">{methods.map(([label, icon]) => <button key={label} type="button" aria-pressed={pay === label} onClick={() => setPay(label)} className={cn(card, "relative flex h-[80px] flex-col items-center justify-center gap-[8px] text-[15px] font-medium", pay === label && "!border-[1.800px] !border-[#1769ff] bg-[#f5f9ff]")}><span className="grid h-[33px] place-items-center">{icon}</span>{label}{pay === label ? <OkDot size={20} tone="#0a63ff" className="absolute right-[5px] top-[5px]" /> : null}</button>)}</div>
        <Btn icon={CreditCard} h={41} size={16} className="mt-[19px]" onClick={() => toast("info", `${pay} to‘lovi hali ulanmagan (namuna)`)}>Tarifni uzaytirish / Yangilash</Btn>
        <div className="mt-[21px] flex shrink-0 items-center justify-between"><b className="text-[17.500px] font-semibold tracking-[-0.04em]">To‘lovlar tarixi</b><Link href="/studio/tarif" className="text-[13px] font-medium text-[#0a5cf0]">Barchasini ko‘rish →</Link></div>
        <div className={cn(card, "mt-[9px] shrink-0 px-[10px]")}>{history.map((row) => <div key={row[1]} className="flex h-[44px] items-center border-b border-[#e8eef8] text-[12.500px] last:border-0"><OkDot size={28} tone="#d7f5df" className="!text-[#0f8a38]" /><span className="ml-[13px] w-[112px] leading-[1.35] text-[#46506c]"><b className="block text-[14px] font-medium text-[#0b1233]">{row[0]}</b>{row[1]}</span><b className="flex-1 text-right text-[14.500px] font-semibold">{som(row[2])}</b><button type="button" onClick={() => receipt(row)} className="ml-[20px] flex items-center gap-[4px] text-[14px] font-medium text-[#0a5cf0]">Chek<Download className="size-[16px]" /></button></div>)}</div>
      </div>
    </Scr>
  );
}

export function ProfilePhone() {
  const router = useRouter();
  const { patchAccount, toast } = useApp();
  const [form, setForm] = useState({ name: "Ibrohim Aka", phone: "+998 91 234 56 78", email: "ibrohim@saytstudio.uz", language: "uz" });
  const [photo, setPhoto] = useState(ph("me"));
  const ok = /^\S+@\S+\.\S+$/.test(form.email);
  return (
    <Scr>
      <BrandTop back="/m/p/66/1" bell menu size={18} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[17px]">
        <Title size={27} className="mt-[7px] px-[2px]" sub={<span className="-mt-[2px] block">Shaxsiy ma’lumotlaringizni boshqaring.</span>}>Profil</Title>
        <label className="relative mx-auto mt-[21px] size-[150px] shrink-0 cursor-pointer"><input type="file" accept="image/*" className="sr-only" onChange={(event) => event.target.files?.[0] && setPhoto(URL.createObjectURL(event.target.files[0]))} /><img src={photo} alt="Profil rasmi" className="size-full rounded-full object-cover" /><span className="absolute bottom-[-1px] right-[2px] grid size-[45px] place-items-center rounded-full border-[3px] border-white bg-[#0a63ff] text-white"><Camera className="size-[22px]" /></span></label>
        <div className="mt-[15px] flex flex-col gap-[19px]">
          <In label={<span className="text-[14.500px]">Ism va familiya</span>} icon={User} h={42} size={16} value={form.name} onChange={(name) => setForm({ ...form, name })} />
          <In label={<span className="text-[14.500px]">Telefon raqam</span>} icon={Phone} h={42} size={16} mode="tel" value={form.phone} onChange={(phone) => setForm({ ...form, phone })} />
          <In label={<span className="text-[14.500px]">Email</span>} icon={Mail} h={42} size={16} mode="email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
          <label><span className="mb-[6px] block text-[14.500px] font-semibold">Til</span><span className="relative flex h-[42px] items-center rounded-[10px] border border-[#d5dff0] bg-white"><Globe className="pointer-events-none absolute left-[14px] size-[21px] text-[#0a5cf0]" strokeWidth={1.8} /><select value={form.language} onChange={(event) => setForm({ ...form, language: event.target.value })} className="size-full appearance-none bg-transparent pl-[47px] text-[16px] outline-none"><option value="uz">O‘zbek</option><option value="ru">Русский</option></select><ChevronDown className="pointer-events-none absolute right-[13px] size-[21px]" /></span></label>
        </div>
        <Foot className="pb-[40px]"><Btn icon={Check} h={46} disabled={!ok || !form.name.trim()} onClick={() => { patchAccount({ ...form, language: form.language as "uz" | "ru" }); toast("success", "Profil saqlandi"); router.push("/m/p/66/1"); }}>Saqlash</Btn></Foot>
      </div>
    </Scr>
  );
}

const roles: { id: string; text: string; icon: IconType; tone: string; tag: "green" | "blue" | "violet" }[] = [
  { id: "Egasi", text: "To‘liq boshqaruv: barcha sozlamalar, to‘lov, jamoa va o‘chirish huquqi.", icon: Crown, tone: "text-[#0a5cf0]", tag: "violet" },
  { id: "Menejer", text: "Kontent va savdo bilan ishlaydi: mahsulotlar, buyurtmalar, sahifalar.", icon: User, tone: "text-[#0a5cf0]", tag: "blue" },
  { id: "Operator", text: "Buyurtmalar va mijozlar bilan ishlaydi, asosiy ma’lumotlarni ko‘radi.", icon: Headphones, tone: "text-[#5b21d8]", tag: "green" },
];

export function TeamPhone() {
  const { toast } = useApp();
  const [team, setTeam] = useState([{ mark: "IA", name: "Ibrohim Aka", mail: "ibrohim@saytstudio.uz", role: "Egasi", tone: "bg-[#d8e8ff] text-[#0a52d6]" }, { mark: "AZ", name: "Aziza Karimova", mail: "aziza@saytstudio.uz", role: "Menejer", tone: "bg-[#e6dcff] text-[#5b2fd6]" }, { mark: "DK", name: "Dilshod Xasanov", mail: "dilshod@saytstudio.uz", role: "Operator", tone: "bg-[#ffeccd] text-[#d06a00]" }]);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(true);
  function set(role: string) {
    if (at === 0 && role !== "Egasi") return toast("error", "Yagona egasining rolini o‘zgartirib bo‘lmaydi");
    setTeam(team.map((man, index) => (index === at ? { ...man, role } : man)));
    toast("success", `${team[at].name}: ${role}`);
  }
  return (
    <Scr>
      <BrandTop back="/m/p/66/1" bell menu size={18} />
      <div className="flex min-h-0 flex-1 flex-col px-[12px]">
        <Title size={27} className="mt-[6px] px-[6px]" sub={<span className="-mt-[2px] block">Saytingiz ustida ishlaydigan jamoa a’zolari.</span>}>Jamoa</Title>
        <Btn icon={UserPlus} h={42} size={16.5} className="mt-[16px]" onClick={() => { navigator.clipboard.writeText("https://saytstudio.uz/taklif").then(() => toast("success", "Taklif havolasi nusxalandi")); }}>Taklif qilish</Btn>
        <div className="mt-[12px] flex flex-col gap-[8px]">{team.map((man, index) => { const role = roles.find((item) => item.id === man.role)!; return <div key={man.mark} className={cn(card, "flex h-[60px] shrink-0 items-center px-[10px]")}><span className={cn("grid size-[43px] shrink-0 place-items-center rounded-full text-[17px] font-medium", man.tone)}>{man.mark}</span><span className="ml-[11px] min-w-0 flex-1 truncate text-[13px] leading-[1.55] text-[#46506c]"><b className="block text-[15.500px] font-semibold text-[#0b1233]">{man.name}</b>{man.mail}</span><Tag2 tone={role.tag} className="!h-[30px]"><role.icon className="size-[16px]" strokeWidth={1.9} />{man.role}</Tag2><button type="button" aria-label={`${man.name}: rol`} onClick={() => { setAt(index); setOpen(true); }} className="ml-[12px]"><Ellipsis className="size-[21px]" strokeWidth={2.4} /></button></div>; })}</div>
      </div>
      {open ? <section className="absolute inset-x-0 bottom-0 z-40 flex flex-col rounded-t-[24px] bg-[#fcfdff] px-[14px] shadow-[0_-8px_30px_rgba(20,40,90,0.16)]" style={{ top: 462 }}>
        <span className="mx-auto mt-[13px] h-[5px] w-[42px] rounded-full bg-[#a3acc2]" />
        <div className="mt-[4px] flex items-center justify-between px-[4px]"><h2 className="text-[25px] font-bold tracking-[-0.045em]">Rolni tanlang</h2><Round label="Yopish" onClick={() => setOpen(false)}><X className="size-[21px]" strokeWidth={2.3} /></Round></div>
        <div className="mt-[8px] flex flex-col gap-[8px]">{roles.map((role) => { const on = team[at].role === role.id; return <button key={role.id} type="button" aria-pressed={on} onClick={() => set(role.id)} className={cn(card, "flex h-[73px] items-center gap-[12px] px-[10px] text-left", on && "!border-[1.800px] !border-[#1769ff]")}><span className={cn("grid size-[47px] shrink-0 place-items-center rounded-[11px] bg-[#eef4ff]", role.tone)}><role.icon className="size-[26px]" strokeWidth={1.8} /></span><span className="flex-1 text-[12.500px] leading-[1.35] tracking-[-0.025em] text-[#36415f]"><b className="block text-[15.500px] font-semibold text-[#0b1233]">{role.id}</b>{role.text}</span><span className={cn("grid size-[22px] shrink-0 place-items-center rounded-full border-[2px]", on ? "border-[#0a63ff]" : "border-[#c3cad8]")}>{on ? <span className="size-[13px] rounded-full bg-[#0a63ff]" /> : null}</span></button>; })}</div>
      </section> : null}
    </Scr>
  );
}
