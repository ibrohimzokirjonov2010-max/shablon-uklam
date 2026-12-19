"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bell, CalendarDays, Camera, ChartNoAxesColumn, Check, ChevronDown, CircleQuestionMark, Clock, Coins, Copy, EllipsisVertical, ExternalLink, Eye, Flashlight, Grid2x2, Grip, Heart, House, Image as ImageIcon, Keyboard, Layers, LockKeyhole, MapPin, Megaphone, Menu, Mic, MoreHorizontal, Palette, Pencil, Percent, Phone, Plus, Redo2, RefreshCw, Rows3, Search, Send, Share2, ShoppingCart, SlidersHorizontal, Sparkles, Square, Star, Tag, TriangleAlert, Truck, Type, Undo2, User, UserRound, X, Zap } from "lucide-react";
import { Arrow, Bar, BrandTop, Btn, Hills, HomeBar, OkDot, Round, Scr, Sheet, Tag2, Thumb, Toggle, Veil, card, ph, som, type IconType } from "./phone-kit";
import { FadeHome, InstaTile, PayDot, TelegramTile, WhatsTile, useCopy } from "./phones-shop";
import { Advisor, Orb, Waves, speak, useSpeech } from "./voice-kit";
import { BagIcon, TeeIcon, TelegramIcon } from "./icons";
import { InstagramIcon } from "./brand-icons";
import { Logo, LogoMark } from "./logo";
import { StatusBar } from "./device";
import { useApp } from "@/lib/data/store";
import type { Promo } from "@/lib/data/types";
import { cn } from "@/lib/cn";

const blend = "mix-blend-multiply object-contain";
const edges = { maskImage: "linear-gradient(90deg,transparent,black 16%,black 84%,transparent),linear-gradient(black 78%,rgba(0,0,0,0.25))", WebkitMaskImage: "linear-gradient(90deg,transparent,black 16%,black 84%,transparent),linear-gradient(black 78%,rgba(0,0,0,0.25))", maskComposite: "intersect", WebkitMaskComposite: "source-in" };
const feather = { maskImage: "radial-gradient(closest-side,black 80%,transparent)", WebkitMaskImage: "radial-gradient(closest-side,black 80%,transparent)" };

function Part({ at, className }: { at: number; className?: string }) {
  return <div className={cn("flex shrink-0 items-center gap-[17px] px-[20px] text-[14.500px] font-medium", className)}><Bar value={(at / 14) * 100} h={10} className="flex-1" />{at} / 14</div>;
}
const VoiceTop = ({ back = "/m/p/53/2" }: { back?: string }) => <><BrandTop back={back} size={18} save /><span className="mt-[2px] block border-t border-[#e8eef8]" /></>;

/** "Type the answer" link that turns into a small form. */
function TypeBox({ onSend, close }: { onSend: (text: string) => void; close: () => void }) {
  const [text, setText] = useState("");
  return <form onSubmit={(event) => { event.preventDefault(); if (text.trim()) onSend(text.trim()); }} className="flex w-full items-center gap-[8px] rounded-[13px] border border-[#1769ff] bg-white pl-[14px] pr-[6px]" style={{ height: 50 }}><input autoFocus value={text} onChange={(event) => setText(event.target.value)} placeholder="Javobingizni yozing" aria-label="Javob" className="min-w-0 flex-1 bg-transparent text-[16px] outline-none" /><button type="button" aria-label="Yopish" onClick={close} className="p-[6px]"><X className="size-[19px]" /></button><button type="submit" aria-label="Yuborish" className="grid size-[38px] place-items-center rounded-[10px] bg-primary text-white"><Send className="size-[19px]" /></button></form>;
}

/* --------------------------------------------------------------- 77 ovoz */

export function VoicePhone() {
  const router = useRouter();
  const { patchOnboarding } = useApp();
  const [type, setType] = useState(false);
  const save = (name: string) => { patchOnboarding({ name }); router.push("/m/p/77/2"); };
  const { listening, live, start, stop } = useSpeech(save);
  return (
    <Scr>
      <VoiceTop />
      <h1 className="mt-[27px] flex shrink-0 items-center justify-center gap-[11px] text-[27.500px] font-bold tracking-[-0.05em]"><Sparkles className="size-[34px] text-[#0a63ff]" strokeWidth={2} />Gapirib sayt yarating</h1>
      <p className="mt-[7px] shrink-0 text-center text-[16px] leading-[1.4] text-[#46506c]">Savollarga ovoz orqali javob bering,<br />biz siz uchun tayyor sayt yaratamiz.</p>
      <Part at={1} className="mt-[20px]" />
      <div className="relative flex min-h-0 flex-1 flex-col items-center">
        <Hills className="top-[18px] [mask-image:linear-gradient(black_35%,transparent)]" />
        <div className="relative mt-[66px] flex w-full shrink-0 items-center pl-[20px] pr-[12px]"><Thumb src={ph("robot-face")} w={90} h={98} r={50} className="ring-4 ring-white/70" /><p className={cn(card, "relative ml-[8px] flex h-[90px] flex-1 items-center !rounded-[16px] pl-[24px] text-[19px] font-medium leading-[1.4] tracking-[-0.035em]")}>Assalomu alaykum!<br />Do‘koningiz nomi nima?</p></div>
        <span className="relative mt-[38px]"><Waves count={25} height={72} gap={5.6} width={4.6} fade="both" tone="#3f87fb" moving={listening} /></span>
        <span className="relative mt-[54px]"><Orb size={122} rings={3} active={listening} label={listening ? "To‘xtatish" : "Gapirish"} onClick={listening ? stop : start} /></span>
        <p className="relative mt-[40px] text-[17.500px] text-[#1d2745]">{live || (listening ? "Tinglayapman..." : "Bosib turing va gapiring")}</p>
        <div className="relative mt-[21px] w-full px-[20px] text-center">{type ? <TypeBox onSend={save} close={() => setType(false)} /> : <button type="button" onClick={() => setType(true)} className="inline-flex items-center gap-[10px] text-[17px] text-[#0a52d6] underline underline-offset-[5px]"><Keyboard className="size-[29px]" strokeWidth={1.7} />Yozib javob berish</button>}</div>
      </div>
    </Scr>
  );
}

export function VoiceConfirmPhone() {
  const router = useRouter();
  const { patchOnboarding } = useApp();
  const [phone, setPhone] = useState("+998 91 123 45 67");
  const [edit, setEdit] = useState(false);
  const ok = () => { patchOnboarding({ phone }); router.push("/m/p/77/3"); };
  const { listening, start, stop } = useSpeech((text) => (/^\s*(ha|xa|to'g'ri|to‘g‘ri)/i.test(text) ? ok() : router.push("/m/p/78/2")));
  return (
    <Scr>
      <VoiceTop back="/m/p/77/1" />
      <Part at={5} className="mt-[23px]" />
      <div className="relative flex min-h-0 flex-1 flex-col px-[18px]">
        <Hills className="top-[70px] [mask-image:linear-gradient(black_35%,transparent)]" />
        <img src={ph("robot")} alt="" className={cn("relative mx-auto mt-[38px] h-[145px] w-[254px] shrink-0", blend)} style={edges} />
        <div className={cn(card, "relative -mx-[6px] -mt-[14px] flex h-[184px] shrink-0 flex-col items-center !rounded-[18px] pt-[20px]")}>
          <span className="flex items-center gap-[13px] text-[16.500px] text-[#1d2745]"><span className="grid size-[43px] place-items-center rounded-full bg-[#e1edff] text-[#0a5cf0]"><Phone className="size-[22px]" /></span>Telefon raqamingiz:</span>
          {edit ? <input autoFocus value={phone} inputMode="tel" aria-label="Telefon raqam" onChange={(event) => setPhone(event.target.value)} onBlur={() => setEdit(false)} className="mt-[11px] w-[320px] border-b-2 border-[#1769ff] bg-transparent text-center text-[30px] font-bold tracking-[-0.045em] outline-none" /> : <b className="mt-[11px] whitespace-nowrap text-[34px] leading-[1.2] tracking-[-0.055em]">{phone}</b>}
          <span className="mt-[6px] text-[21px]">— to‘g‘rimi?</span>
        </div>
        <Btn onClick={ok} icon={Check} h={51} size={19} className="relative mt-[25px]">Ha, to‘g‘ri</Btn>
        <Btn onClick={() => setEdit(true)} look="line" icon={Pencil} h={50} size={19} className="relative mt-[15px]">Tuzatish</Btn>
        <button type="button" onClick={listening ? stop : start} className="relative mx-auto mt-[23px] flex h-[45px] shrink-0 items-center gap-[12px] rounded-full bg-[#dfebff] px-[20px] text-[17px] text-[#36415f]"><Mic className="size-[24px] text-[#0a5cf0]" strokeWidth={1.8} /><span>{listening ? "Tinglayapman..." : <>Yoki ayting: <b className="font-semibold text-[#0a52d6]">“ha”</b></>}</span></button>
        <span className="relative mx-auto mt-[26px]"><Waves count={21} height={52} gap={4.6} width={3.6} fade="both" tone="#3f87fb" moving={listening} /></span>
        <Hills className="bottom-0" flip />
      </div>
    </Scr>
  );
}

export function VoiceProductPhone() {
  const router = useRouter();
  const { upsertProduct, newId, toast } = useApp();
  const [form, setForm] = useState({ name: "Qora kechki ko‘ylak", price: "350 000", text: "Zamonaviy qora kechki ko‘ylak. Maxsus tadbirlar, kechki uchrashuvlar va bayramlar uchun ideal tanlov." });
  const [sizes, setSizes] = useState(["S", "M", "L"]);
  const [image, setImage] = useState("");
  const [ai, setAi] = useState(true);
  function save(next?: boolean) {
    const price = Number(form.price.replace(/\D/g, ""));
    if (!form.name.trim() || !price) return toast("error", "Nomi va narxini kiriting");
    upsertProduct({ id: newId("p"), name: form.name, sku: "OVOZ", category: "Ko'ylaklar", price, stock: 0, active: false, image: image || "/design/p/blazer.jpg", description: form.text, sizes, colors: [] });
    toast("success", "Qoralama saqlandi");
    if (next) router.push("/m/p/78/3");
  }
  const add = () => setSizes([...sizes, ["XS", "S", "M", "L", "XL", "XXL"].find((size) => !sizes.includes(size)) ?? ""].filter(Boolean));
  const field = "h-[38px] w-full rounded-[10px] border border-[#d5dff0] bg-white px-[13px] text-[16px] outline-none focus:border-[#1769ff]";
  return (
    <Scr>
      <VoiceTop back="/m/p/77/2" />
      <Part at={9} className="mt-[23px]" />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[13px]">
        <div className="mt-[30px] flex shrink-0 items-center"><Thumb src={ph("robot-face")} w={60} h={66} r={33} /><p className={cn(card, "ml-[11px] flex h-[73px] flex-1 items-center justify-between !rounded-[15px] pl-[21px] pr-[19px] text-[18px] font-medium leading-[1.4] tracking-[-0.035em]")}><span>Qora kechki ko‘ylak,<br />350 ming, S, M, L</span><Waves count={10} height={38} gap={3.6} width={2.8} fade="both" tone="#5c9bff" /></p></div>
        <div className={cn(card, "mt-[23px] shrink-0 !rounded-[17px] px-[13px] pb-[14px] pt-[11px]")}>
          <h1 className="flex items-center gap-[14px] text-[18px] font-semibold tracking-[-0.04em]"><BagIcon className="size-[30px]" strokeWidth={1.9} /><span>Yangi mahsulot <span className="font-normal">(qoralama)</span></span></h1>
          <div className="mt-[15px] flex gap-[15px]">
            <label className="relative flex h-[185px] w-[130px] shrink-0 cursor-pointer flex-col items-center justify-center gap-[8px] overflow-hidden rounded-[12px] border-[1.500px] border-dashed border-[#8cb3fb] bg-[#f3f8ff] text-[14.500px] font-medium text-[#0a52d6]"><input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) setImage(URL.createObjectURL(file)); }} />{image ? <img src={image} alt="" className="absolute inset-0 size-full object-cover" /> : <><Camera className="size-[38px]" strokeWidth={1.6} />Suratga olish</>}</label>
            <div className="min-w-0 flex-1 text-[14px] font-semibold"><label className="block">Nomi<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className={cn(field, "mt-[4px] font-normal")} /></label><label className="mt-[8px] block">Narxi<span className="relative mt-[4px] block"><input value={`${form.price} so‘m`} onChange={(event) => setForm({ ...form, price: event.target.value.replace(/\D/g, "").replace(/\B(?=(\d{3})+$)/g, " ") })} className={cn(field, "font-normal")} /></span></label><span className="mt-[8px] block">O‘lchamlar</span><span className="mt-[6px] flex gap-[6px] font-medium">{sizes.slice(0, 3).map((size) => <button key={size} type="button" aria-label={`${size}ni olib tashlash`} onClick={() => setSizes(sizes.filter((item) => item !== size))} className="flex h-[32px] flex-1 items-center justify-center gap-[7px] rounded-[10px] border border-[#d5dff0] text-[15px]">{size}<X className="size-[14px]" strokeWidth={2.2} /></button>)}<button type="button" aria-label="O‘lcham qo‘shish" onClick={add} className="grid size-[32px] shrink-0 place-items-center rounded-full border border-[#d5dff0]"><Plus className="size-[18px]" /></button></span></div>
          </div>
          <div className="mt-[18px] flex items-center justify-between text-[16.500px] font-semibold">Tavsif{ai ? <span className="flex h-[33px] items-center gap-[7px] rounded-[10px] bg-[#f1e8ff] px-[13px] text-[14px] font-medium text-[#6b21d8]"><Sparkles className="size-[18px]" />AI yozdi</span> : null}</div>
          <div className="relative mt-[4px]"><textarea value={form.text} maxLength={300} aria-label="Tavsif" onChange={(event) => { setForm({ ...form, text: event.target.value }); setAi(false); }} className="block h-[111px] w-full resize-none rounded-[12px] border border-[#d5dff0] bg-white px-[15px] py-[10px] text-[15.500px] leading-[1.45] tracking-[-0.02em] outline-none focus:border-[#1769ff]" /><span className="absolute bottom-[8px] right-[13px] text-[13px] text-[#46506c]">{form.text.length} / 300</span></div>
        </div>
        <div className="mb-[50px] mt-auto flex shrink-0 gap-[14px] px-[6px] pt-[14px]"><Btn look="soft" icon={Check} h={51} size={17.5} className="!w-[163px] shrink-0 border border-[#9cc0ff] !text-[#0b1233]" onClick={() => save()}>Saqlash</Btn><Btn after={ArrowRight} h={51} size={17.5} onClick={() => save(true)}>Keyingisi</Btn></div>
      </div>
    </Scr>
  );
}

/* ------------------------------------------------------- 78 ovoz holatlari */

export function MicPermission() {
  const router = useRouter();
  const { toast } = useApp();
  const list: [IconType, string][] = [[Mic, "Savollarga ovoz orqali javob berasiz"], [Zap, "Tezroq va qulayroq sayt yaratasiz"], [LockKeyhole, "Ma’lumotlaringiz xavfsiz saqlanadi"]];
  async function allow() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      toast("success", "Mikrofonga ruxsat berildi");
      router.push("/m/p/77/1");
    } catch { toast("error", "Ruxsat berilmadi. Brauzer sozlamalaridan mikrofonni yoqing"); }
  }
  return (
    <Scr>
      <VoiceTop />
      <Part at={1} className="mt-[21px]" />
      <div className="flex min-h-0 flex-1 flex-col px-[18px]">
        <img src={ph("mic")} alt="" className={cn("mx-auto mt-[26px] h-[212px] w-[302px] shrink-0", blend)} style={edges} />
        <h1 className="mt-[20px] text-center text-[32px] font-bold leading-[1.2] tracking-[-0.05em]">Mikrofonga ruxsat</h1>
        <p className="mt-[7px] text-center text-[18px] leading-[1.4] text-[#46506c]">Savollarga ovoz bilan javob berish<br />uchun mikrofon kerak.</p>
        <div className="mt-[14px] shrink-0 px-[14px]">{list.map(([Icon, label]) => <div key={label} className="flex h-[45.500px] items-center gap-[16px] text-[16px] tracking-[-0.03em]"><span className="grid size-[39px] shrink-0 place-items-center rounded-full bg-[#e6f0ff] text-[#0a3cae]"><Icon className="size-[22px]" strokeWidth={2} /></span>{label}</div>)}</div>
        <Btn onClick={allow} icon={Mic} h={52} size={19} iconSize={25} className="mt-[30px]">Ruxsat berish</Btn>
        <Btn href="/m/p/53/2" look="line" icon={Keyboard} h={52} size={19} iconSize={29} className="mt-[13px]">Yozib javob berish</Btn>
      </div>
    </Scr>
  );
}

export function DidntHear() {
  const router = useRouter();
  const [type, setType] = useState(false);
  const next = () => router.push("/m/p/77/3");
  const { listening, live, start, stop } = useSpeech(next);
  return (
    <Scr>
      <VoiceTop back="/m/p/77/2" />
      <Part at={5} className="mt-[21px]" />
      <div className="relative flex min-h-0 flex-1 flex-col px-[18px]">
        <img src={ph("robot-ask")} alt="" className={cn("mx-auto mt-[26px] h-[180px] w-[263px] shrink-0", blend)} style={edges} />
        <div className={cn(card, "relative -mx-[6px] -mt-[3px] flex h-[146px] shrink-0 flex-col items-center justify-center !rounded-[18px] text-center")}><b className="text-[26px] font-bold leading-[1.28] tracking-[-0.05em]">Kechirasiz, yaxshi<br />eshitmadim.</b><span className="mt-[4px] text-[20px]">Yana bir bor aytasizmi?</span></div>
        <span className="mx-auto mt-[21px] flex h-[49px] shrink-0 items-center gap-[15px] rounded-full bg-[#ffefcf] px-[30px] text-[17.500px] font-medium tracking-[-0.03em] text-[#4a2c00]"><TriangleAlert className="size-[29px] text-[#a35c00]" strokeWidth={1.9} />Atrofda shovqin ko‘p</span>
        <Btn onClick={listening ? stop : start} icon={Mic} h={51} size={19} iconSize={24} className="relative z-10 mt-[34px]">{listening ? live || "Tinglayapman..." : "Qayta gapirish"}</Btn>
        <div className="relative z-10 mt-[13px] shrink-0">{type ? <TypeBox onSend={next} close={() => setType(false)} /> : <Btn onClick={() => setType(true)} look="line" icon={Keyboard} h={50} size={18.5} iconSize={29}>Yozib yuborish</Btn>}</div>
        <span className="relative z-10 mx-auto mt-[21px]"><Waves count={25} height={60} gap={4.800} width={3.6} fade="both" tone="#3f87fb" moving={listening} /></span>
        <Hills className="bottom-0" flip />
      </div>
    </Scr>
  );
}

export function VoiceDone() {
  const rest: [IconType, string, string, string][] = [[ImageIcon, "Do‘kon logotipi", "Logotip yoki brend nomi rasmi", "/m/p/72/1"], [Truck, "Yetkazib berish shartlari", "Hudud va yetkazish narxi", "/m/p/66/2"]];
  return (
    <Scr>
      <VoiceTop back="/m/p/77/3" />
      <Part at={12} className="mt-[21px]" />
      <div className="relative flex min-h-0 flex-1 flex-col px-[17px]">
        <Hills className="top-[90px] [mask-image:linear-gradient(black_35%,transparent)]" />
        <img src={ph("robot-win")} alt="" className={cn("relative mx-auto mt-[17px] h-[160px] w-[283px] shrink-0", blend)} style={edges} />
        <h1 className="relative -mt-[6px] text-center text-[34px] font-bold leading-[1.2] tracking-[-0.05em]">Saytingiz tayyor!</h1>
        <p className="relative mt-[6px] text-center text-[19px] leading-[1.55] text-[#36415f]">12 ta savolga javob berildi,<br /><b className="font-semibold text-[#0a5cf0]">2 tasi qoldi.</b></p>
        <div className={cn(card, "relative -mx-[6px] mt-[17px] shrink-0 !rounded-[17px] px-[11px] pb-[12px] pt-[13px]")}><b className="px-[6px] text-[20px] font-semibold tracking-[-0.045em]">Qolgan savollar (2 ta)</b>{rest.map(([Icon, label, text, href], index) => <Link key={label} href={href} className={cn("flex h-[62px] items-center gap-[17px] rounded-[13px] border border-[#e1e9f7] bg-white px-[14px]", index ? "mt-[10px]" : "mt-[10px]")}><Icon className="size-[31px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="flex-1 text-[14px] leading-[1.45] tracking-[-0.03em] text-[#46506c]"><b className="block text-[16.500px] font-semibold text-[#0b1233]">{label}</b>{text}</span><Arrow /></Link>)}</div>
        <Btn href="/s/moda-uz" icon={ExternalLink} h={51} size={19} iconSize={23} className="relative mt-[31px]">Saytni ko‘rish</Btn>
        <Btn href="/m/p/72/1" look="line" icon={Pencil} h={51} size={19} className="relative mt-[13px]">Qolganlarini to‘ldirish</Btn>
      </div>
    </Scr>
  );
}

/* ---------------------------------------------------------- 50 ovozli suhbat */

const question = "Soat nechadan nechagacha ishlaysiz?";

function TalkTop() {
  return (
    <>
      <div className="phone-top flex h-[48px] shrink-0 items-center gap-[11px] pl-[21px] pr-[18px] text-[21px] font-semibold tracking-[-0.045em]"><Logo size={35} wordmark={false} />Sayt Studio<Round href="/m/p/66/1" label="Yopish" className="ml-auto !size-[34px]"><X className="size-[20px]" strokeWidth={2} /></Round></div>
      <div className="mx-[20px] mt-[7px] flex h-[36px] shrink-0 items-center rounded-full bg-white/80 px-[18px] text-[16px] font-semibold shadow-[0_2px_12px_rgba(40,80,170,0.07)]">6 / 14<span className="relative ml-[22px] flex flex-1 items-center justify-between"><span className="absolute left-[4px] h-[2.500px] w-[37%] bg-[#0a63ff]" />{Array.from({ length: 13 }, (_, index) => <span key={index} className={cn("relative rounded-full", index < 5 ? "size-[11px] bg-[#0a63ff]" : "size-[7px] bg-[#c3cfe4]")} />)}</span></div>
    </>
  );
}
const talkBg = "bg-[linear-gradient(180deg,#f9fbff,#eef4ff)]";

export function Voice50a() {
  const router = useRouter();
  const [type, setType] = useState(false);
  const next = () => router.push("/m/p/50/3");
  return (
    <Scr className={talkBg}>
      <TalkTop />
      <div className="relative flex min-h-0 flex-1 flex-col items-center">
        <Hills className="bottom-0 !h-[230px]" />
        <button type="button" aria-label="Savolni tinglash" onClick={() => speak(question)} className="relative mt-[30px]"><Advisor size={126} /></button>
        <h1 className={cn(card, "relative mt-[15px] flex h-[163px] w-[340px] shrink-0 items-center justify-center !rounded-[30px] text-center text-[30.500px] font-bold leading-[1.28] tracking-[-0.045em]")}>Soat nechadan<br />nechagacha<br />ishlaysiz?</h1>
        <span className="relative mt-[55px]"><Orb size={136} rings={3} label="Gapirish" onClick={() => router.push("/m/p/50/2")} /></span>
        <div className="relative mb-[46px] mt-auto w-full px-[24px] text-center">{type ? <TypeBox onSend={next} close={() => setType(false)} /> : <button type="button" onClick={() => setType(true)} className="inline-flex h-[46px] items-center gap-[12px] rounded-full border border-[#a9c4f5] bg-white px-[31px] text-[16.500px] font-medium text-[#0a3cae]"><Keyboard className="size-[29px]" strokeWidth={1.7} />Yozib javob berish</button>}</div>
      </div>
    </Scr>
  );
}

export function Voice50b() {
  const router = useRouter();
  const { listening, live, start, stop } = useSpeech(() => router.push("/m/p/50/3"));
  return (
    <Scr className={talkBg}>
      <TalkTop />
      <div className="relative flex min-h-0 flex-1 flex-col items-center">
        <Hills className="bottom-0 !h-[230px]" />
        <div className="relative mt-[45px] flex w-full shrink-0 items-center gap-[14px] pl-[28px] pr-[26px]"><Advisor size={90} /><p className={cn(card, "flex h-[107px] flex-1 items-center !rounded-[22px] pl-[26px] text-[19px] font-semibold leading-[1.38] tracking-[-0.04em]")}>Soat nechadan<br />nechagacha<br />ishlaysiz?</p></div>
        <blockquote className={cn(card, "relative mt-[38px] flex h-[109px] w-[348px] shrink-0 items-center justify-center !rounded-[24px] px-[40px] text-center text-[22.500px] italic leading-[1.5] tracking-[-0.04em]")}><span className="absolute left-[18px] top-[4px] text-[42px] font-bold not-italic leading-none text-[#0a63ff]">“</span>{live || <>Har kuni 9 dan 21 gacha,<br />yakshanba dam</>}<span className="absolute bottom-[-16px] right-[18px] text-[42px] font-bold not-italic leading-none text-[#0a63ff]">”</span></blockquote>
        <span className="relative mt-[28px]"><Waves count={41} height={76} gap={4.300} width={3.800} fade="both" tone="#2f80ff" moving /></span>
        <span className="relative mt-[23px] flex h-[41px] shrink-0 items-center gap-[12px] rounded-full bg-[#ffe1e4] px-[22px] text-[19px] font-medium text-[#d0182a]"><span className="ss-orb size-[14px] rounded-full bg-[#f0222d]" />{listening ? "Eshityapman..." : "Tinglayapman..."}</span>
        <button type="button" aria-label={listening ? "To‘xtatish" : "Gapirishni boshlash"} onClick={listening ? stop : start} onDoubleClick={() => router.push("/m/p/50/3")} className="relative mt-[38px] grid size-[88px] shrink-0 place-items-center rounded-full border-[3px] border-white bg-[linear-gradient(170deg,#06a6ff,#0063ff_48%,#0046f5)] text-white shadow-[0_0_0_12px_rgba(40,150,255,0.15)]"><Square className="size-[31px]" fill="currentColor" /></button>
        <Link href="/m/p/50/3" className="relative mt-[24px] text-[14px] text-[#46506c]">Davom etish</Link>
      </div>
    </Scr>
  );
}

export function Voice50c() {
  const rows: [IconType, ReactNode][] = [[Phone, "+998 90 123 45 67"], [TelegramIcon, "@modauz_uz"], [InstagramIcon, "@modauz"], [MapPin, <>Toshkent sh., Chilonzor tumani<br />9-kvartal, Makro yonida</>]];
  return (
    <Scr className={talkBg}>
      <TalkTop />
      <div className="relative flex min-h-0 flex-1 flex-col px-[20px]">
        <Hills className="bottom-0 !h-[230px]" />
        <div className="mt-[33px] flex h-[56px] shrink-0 items-center justify-center gap-[13px] rounded-[17px] bg-[#d8f7dc] text-[20px] font-semibold tracking-[-0.04em]"><OkDot size={32} tone="#12a53b" />Yozib oldim <Check className="-ml-[4px] size-[22px] text-[#0f8a34]" strokeWidth={2.4} /></div>
        <p className="mt-[17px] shrink-0 text-center text-[17.500px] tracking-[-0.03em] text-[#36415f]">Ish vaqtingiz saytingizga qo‘shildi.</p>
        <div className={cn(card, "relative mt-[19px] h-[316px] shrink-0 !rounded-[19px] px-[17px] pt-[14px]")}><h1 className="pl-[4px] text-[24px] font-bold tracking-[-0.045em]">Aloqa</h1>{rows.map(([Icon, text], index) => <div key={index} className={cn("flex items-center gap-[22px] border-b border-[#e8eef8] pl-[12px] text-[17px] leading-[1.3] tracking-[-0.035em]", index === 3 ? "h-[57px] border-0" : "h-[43px]")}><Icon className="size-[24px] shrink-0" strokeWidth={1.8} /><span>{text}</span></div>)}<div className="-ml-[1px] mt-[4px] flex h-[46px] items-center gap-[22px] rounded-[13px] bg-[#dcfae1] pl-[13px] text-[18px] font-semibold tracking-[-0.035em]"><Clock className="size-[24px]" strokeWidth={1.9} />Har kuni: 09:00 – 21:00</div><svg viewBox="0 0 34 30" className="absolute bottom-[68px] right-[3px] w-[36px]" fill="none" stroke="#23b04a" strokeWidth="3" strokeLinecap="round" aria-hidden><path d="M9 14 4 3M17 17l5-10M22 23l9-4" /></svg></div>
        <Btn href="/m/p/77/3" after={ArrowRight} h={57} size={19.5} iconSize={24} className="relative mb-[70px] mt-auto !rounded-[17px]">Keyingi savol</Btn>
      </div>
    </Scr>
  );
}

/* ----------------------------------------------------------- 81 aksiyalar */

const codes: Promo[] = [
  { id: "m1", code: "QISH20", type: "foiz", value: 20, used: 34, limit: 100, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: false },
  { id: "m2", code: "CHEGIRMA50", type: "summa", value: 50000, used: 12, limit: 50, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: false },
  { id: "m3", code: "YETKAZISH0", type: "yetkazish", value: 0, used: 78, limit: 200, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: false },
];

export function Promos81({ dim }: { dim?: boolean }) {
  const { promos, togglePromo, toast } = useApp();
  const [tab, setTab] = useState("kod");
  const [off, setOff] = useState<string[]>([]);
  const mine = promos.filter((promo) => !["pr1", "pr2", "pr3"].includes(promo.id));
  const list = [...mine, ...codes];
  const flip = (promo: Promo) => (mine.includes(promo) ? togglePromo(promo.id) : setOff(off.includes(promo.id) ? off.filter((id) => id !== promo.id) : [...off, promo.id]));
  return (
    <Scr dim={dim}>
      <BrandTop back="/m/p/66/1" size={18} save />
      <div className="relative flex min-h-0 flex-1 flex-col border-t border-[#e8eef8]">
        <div className="flex shrink-0 gap-[20px] px-[20px] pt-[11px]"><Megaphone className="mt-[3px] size-[35px] shrink-0 text-[#0a3cdb]" strokeWidth={1.9} /><span><h1 className="text-[26.500px] font-bold leading-[1.2] tracking-[-0.05em]">Aksiyalar</h1><p className="mt-[3px] whitespace-nowrap text-[13.800px] tracking-[-0.03em] text-[#36415f]">Chegirmalar, promo-kodlar va maxsus takliflar.</p></span></div>
        <div className="mx-[12px] mt-[17px] flex h-[58px] shrink-0 rounded-t-[13px] border border-b-0 border-[#e7edf8] bg-[#f6f9ff]">{[["aksiya", "Aksiyalar", Megaphone], ["kod", "Promo-kodlar", Tag]].map(([id, label, icon]) => { const Icon = icon as IconType; const on = tab === id; return <button key={String(id)} type="button" aria-pressed={on} onClick={() => setTab(String(id))} className={cn("flex flex-1 items-center justify-center gap-[12px] text-[17px] font-medium tracking-[-0.035em]", on && "border-b-[3.500px] border-[#0a63ff] text-[#0a3cdb]")}><Icon className="size-[25px]" strokeWidth={1.9} />{String(label)}</button>; })}</div>
        <div className="scroll flex min-h-0 flex-1 flex-col gap-[13px] px-[12px] pb-[90px] pt-[21px]">
          {tab === "aksiya" ? <div className="py-[60px] text-center text-[16px] text-[#46506c]"><b className="block text-[19px] text-[#0b1233]">Hozircha aksiya yo‘q</b><span className="mt-[6px] block">Saytga aksiya bannerini qo‘shing.</span><Link href="/m/p/74/2" className="mt-[16px] inline-block font-medium text-[#0a5cf0]">Banner qo‘shish →</Link></div> : list.map((promo) => { const on = promo.active && !off.includes(promo.id); return (
            <div key={promo.id} className={cn(card, "shrink-0 px-[15px] pb-[12px] pt-[12px]", !on && "opacity-70")}>
              <div className="flex items-center gap-[14px]"><Tag className="size-[29px] text-[#0a3cdb]" strokeWidth={1.8} /><b className="flex-1 truncate text-[21px] font-semibold tracking-[-0.055em]">{promo.code}</b><Tag2 tone={on ? "green" : "amber"} className="!h-[28px] !text-[14.500px]">{on ? "Faol" : "O‘chiq"}</Tag2><Toggle on={on} onChange={() => flip(promo)} label={promo.code} w={48} /></div>
              <div className="mt-[14px] flex items-center gap-[21px]"><span className="flex h-[41px] items-center gap-[8px] whitespace-nowrap rounded-[10px] bg-[#e3edff] px-[12px] font-semibold tracking-[-0.045em] text-[#0a3cdb]" style={{ fontSize: promo.type === "foiz" ? 30 : promo.type === "summa" ? 20 : 16.5, paddingInline: promo.type === "foiz" ? 25 : 12 }}>{promo.type === "yetkazish" ? <Truck className="size-[23px]" strokeWidth={1.9} /> : null}{promo.type === "foiz" ? `-${promo.value}%` : promo.type === "summa" ? `-${som(promo.value)}` : "Bepul yetkazish"}</span><span className="min-w-0 flex-1 text-[16px] tracking-[-0.04em]">{promo.used} / {promo.limit} ishlatildi<Bar value={(promo.used / promo.limit) * 100} h={10} className="mt-[7px]" /></span></div>
              <div className="mt-[14px] flex items-center gap-[12px] text-[15.500px] tracking-[-0.03em]"><CalendarDays className="size-[21px]" strokeWidth={1.9} /><span className="flex-1">{promo.from} – {promo.to}</span><Link href="/m/p/81/3" aria-label={`${promo.code}: ulashish`}><EllipsisVertical className="size-[22px]" strokeWidth={2.6} /></Link></div>
            </div>
          ); })}
        </div>
        {dim ? null : <button type="button" aria-label="Yangi promo-kod" onClick={() => toast("info", "Yangi promo-kod")} className="absolute bottom-[68px] right-[19px] z-20 grid size-[70px] place-items-center overflow-hidden rounded-full bg-[linear-gradient(180deg,#1c7dff,#0050f0)] text-white shadow-[0_8px_20px_rgba(0,80,240,0.35)]"><Link href="/m/p/81/2" aria-label="Yangi promo-kod" className="grid size-full place-items-center"><Plus className="size-[35px]" strokeWidth={1.9} /></Link></button>}
      </div>
    </Scr>
  );
}

const dots = (value: string) => value.split("-").reverse().join(".");

const Need = ({ children }: { children: ReactNode }) => <span className="block text-[15.500px] font-medium tracking-[-0.03em]">{children} <span className="text-[#f0222d]">*</span></span>;

export function PromoForm81() {
  const router = useRouter();
  const { upsertPromo, newId, toast } = useApp();
  const [code, setCode] = useState("QISH20");
  const [type, setType] = useState<Promo["type"]>("foiz");
  const [value, setValue] = useState("20");
  const [from, setFrom] = useState("2026-12-01");
  const [to, setTo] = useState("2026-12-31");
  const [fresh, setFresh] = useState(false);
  const kinds: [Promo["type"], string, IconType][] = [["foiz", "Foiz", Percent], ["summa", "Summa", Coins], ["yetkazish", "Bepul yetkazish", Truck]];
  function save() {
    const amount = Number(value.replace(/\D/g, ""));
    if (code.trim().length < 3) return toast("error", "Kod kamida 3 ta belgi bo‘lsin");
    if (type !== "yetkazish" && (!amount || (type === "foiz" && amount > 100))) return toast("error", "Chegirma qiymatini to‘g‘ri kiriting");
    if (from > to) return toast("error", "Muddat noto‘g‘ri");
    upsertPromo({ id: newId("pr"), code: code.trim().toUpperCase(), type, value: type === "yetkazish" ? 0 : amount, used: 0, limit: 100, from: dots(from), to: dots(to), active: true, minOrder: 0, newOnly: fresh });
    toast("success", "Promo-kod saqlandi");
    router.push("/m/p/81/1");
  }
  return (
    <div className="relative h-full">
      <Promos81 dim /><Veil />
      <Sheet top={129} title="Yangi promo-kod" icon={Tag} size={25} close="/m/p/81/1" pad={16} className="phone [&>header]:!mt-[16px] [&>header]:border-b [&>header]:border-transparent">
        <div className="scroll flex min-h-0 flex-1 flex-col pb-[46px]">
          <div className="mt-[25px]"><Need>Kod</Need></div>
          <div className="mt-[6px] flex shrink-0 gap-[13px]"><input value={code} aria-label="Kod" onChange={(event) => setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} className="h-[46px] min-w-0 flex-1 rounded-[11px] border border-[#d5dff0] bg-white px-[21px] text-[18px] outline-none focus:border-[#1769ff]" /><button type="button" onClick={() => setCode(`MODA${Math.floor(10 + Math.random() * 90)}`)} className="flex h-[46px] w-[127px] items-center justify-center gap-[11px] rounded-[11px] border border-[#cfdff9] bg-[#f3f8ff] text-[16.500px] font-medium text-[#0a52d6]"><RefreshCw className="size-[22px]" />Yaratish</button></div>
          <div className="mt-[22px]"><Need>Chegirma turi</Need></div>
          <div className={cn(card, "mt-[7px] flex h-[65px] shrink-0")}>{kinds.map(([id, label, Icon]) => <button key={id} type="button" aria-pressed={type === id} onClick={() => { setType(id); setValue(id === "summa" ? "50 000" : "20"); }} className={cn("flex flex-1 flex-col items-center justify-center gap-[5px] whitespace-nowrap border-r border-[#e8eef8] text-[14px] font-medium tracking-[-0.035em] last:border-0", type === id && "rounded-[12px] bg-primary text-white")}><Icon className="size-[25px]" strokeWidth={1.9} />{label}</button>)}</div>
          {type === "yetkazish" ? <p className="mt-[20px] rounded-[12px] bg-[#eaf2ff] px-[16px] py-[14px] text-[15px]">Mijoz yetkazib berish uchun to‘lamaydi.</p> : <><div className="mt-[21px]"><Need>Chegirma qiymati</Need></div><div className="mt-[6px] flex h-[43px] shrink-0 overflow-hidden rounded-[11px] border border-[#d5dff0] bg-white focus-within:border-[#1769ff]"><input value={value} inputMode="numeric" aria-label="Chegirma qiymati" onChange={(event) => setValue(event.target.value.replace(/\D/g, "").replace(/\B(?=(\d{3})+$)/g, " "))} className="min-w-0 flex-1 px-[18px] text-[18px] outline-none" /><span className="grid min-w-[49px] place-items-center border-l border-[#e1e9f7] bg-[#f3f7fe] px-[10px] text-[17px]">{type === "foiz" ? "%" : "so‘m"}</span></div></>}
          <div className="mt-[21px]"><Need>Amal qilish muddati</Need></div>
          <div className="mt-[6px] flex h-[46px] shrink-0 items-center gap-[12px] rounded-[11px] border border-[#d5dff0] bg-white px-[16px] text-[17px] tracking-[-0.02em]"><CalendarDays className="size-[23px]" strokeWidth={1.9} /><label className="relative">{dots(from)}<input type="date" value={from} aria-label="Boshlanishi" onChange={(event) => event.target.value && setFrom(event.target.value)} className="absolute inset-0 size-full opacity-0" /></label>–<label className="relative">{dots(to)}<input type="date" value={to} aria-label="Tugashi" onChange={(event) => event.target.value && setTo(event.target.value)} className="absolute inset-0 size-full opacity-0" /></label></div>
          <div className={cn(card, "mt-[20px] flex h-[93px] shrink-0 items-start gap-[16px] px-[14px] pt-[16px]")}><UserRound className="mt-[5px] size-[24px]" strokeWidth={1.9} /><span className="flex-1 text-[14px] leading-[1.4] tracking-[-0.025em] text-[#46506c]"><b className="mb-[2px] block whitespace-nowrap text-[17px] font-semibold text-[#0b1233]">Faqat yangi mijozlar uchun</b>Bu promo-kod faqat birinchi buyurtma uchun.</span><Toggle on={fresh} onChange={setFresh} label="Faqat yangi mijozlar uchun" w={47} /></div>
          <Btn onClick={save} icon={Check} h={51} size={19} iconSize={24} className="mt-auto">Saqlash</Btn>
          <span className="h-[23px] shrink-0" />
        </div>
      </Sheet><FadeHome />
    </div>
  );
}

export function PromoShare81() {
  const copy = useCopy();
  const { toast } = useApp();
  const text = "QISH20 promo-kodi bilan −20% chegirma! https://moda-uz.saytstudio.uz";
  function picture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1920;
    const pen = canvas.getContext("2d");
    if (!pen) return;
    const fill = pen.createLinearGradient(0, 0, 1080, 1920);
    fill.addColorStop(0, "#2a7bff"); fill.addColorStop(1, "#5a3df0");
    pen.fillStyle = fill; pen.fillRect(0, 0, 1080, 1920);
    pen.fillStyle = "#fff"; pen.beginPath(); pen.roundRect(140, 760, 800, 280, 40); pen.fill();
    pen.textAlign = "center"; pen.font = "600 56px sans-serif"; pen.fillText("ModaUZ · Promo-kod", 540, 660);
    pen.fillText("−20% chegirma", 540, 1170);
    pen.fillStyle = "#0b1233"; pen.font = "800 170px sans-serif"; pen.fillText("QISH20", 540, 960);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png"); link.download = "QISH20-story.png"; link.click();
    toast("success", "Story uchun rasm yuklandi");
  }
  const row = cn(card, "flex h-[65px] w-full shrink-0 items-center gap-[19px] px-[17px] text-left text-[17px] font-medium tracking-[-0.035em]");
  return (
    <div className="relative h-full">
      <Promos81 dim /><span className="absolute inset-x-0 bottom-0 top-[100px] z-30 bg-[#eef3fb]/80" />
      <Sheet top={129} title="Promo-kodni ulashish" icon={Share2} size={24.5} close="/m/p/81/1" pad={11} className="phone [&>header]:ml-[12px] [&>header]:!mt-[21px] [&>header]:!gap-[16px]">
        <p className="mt-[27px] shrink-0 text-center text-[16.500px] leading-[1.4] tracking-[-0.025em] text-[#46506c]">Promo-kodni mijozlaringiz bilan ulashing<br />va ko‘proq buyurtma oling.</p>
        <div className="relative mt-[24px] h-[225px] shrink-0 overflow-hidden rounded-[18px] bg-[linear-gradient(120deg,#2a7bff,#4a7dff_45%,#6a5cf0)]">
          <img src={ph("gift")} alt="" className="absolute left-[4px] top-[27px] h-[151px] w-[134px] object-cover" style={feather} />
          <span className="absolute left-[174px] top-[27px] flex h-[29px] items-center rounded-[9px] bg-white px-[14px] text-[15.500px] font-medium text-[#0a3cdb]">Promo-kod</span>
          <span className="absolute left-[108px] top-[64px] grid h-[84px] w-[237px] place-items-center bg-white text-[43px] font-bold tracking-[-0.055em]" style={{ borderRadius: 14, maskImage: "radial-gradient(circle 7px at 0 50%,transparent 98%,black) , radial-gradient(circle 7px at 100% 50%,transparent 98%,black)", WebkitMaskImage: "radial-gradient(circle 7px at 0 50%,transparent 98%,black), radial-gradient(circle 7px at 100% 50%,transparent 98%,black)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}>QISH20</span>
          <span className="absolute left-[108px] top-[156px] flex h-[46px] w-[210px] items-center justify-center rounded-[13px] bg-white text-[21px] font-semibold tracking-[-0.045em] text-[#0a3cdb]">-20% chegirma</span>
        </div>
        <div className="mt-[25px] flex flex-col gap-[10px] px-[5px]">
          <a href={`https://t.me/share/url?url=${encodeURIComponent("https://moda-uz.saytstudio.uz")}&text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className={row}><TelegramTile size={43} /><span className="flex-1">Telegram’da ulashish</span><Arrow /></a>
          <button type="button" onClick={picture} className={row}><InstaTile size={43} /><span className="flex-1 whitespace-nowrap">Instagram story uchun rasm</span><Arrow /></button>
          <button type="button" onClick={() => copy("QISH20")} className={row}><span className="grid w-[43px] place-items-center"><Copy className="size-[28px]" strokeWidth={1.9} /></span><span className="flex-1">Nusxa olish</span><Tag2 className="!h-[31px] !rounded-full !px-[13px] !text-[15px]">QISH20</Tag2></button>
        </div>
      </Sheet><FadeHome />
    </div>
  );
}

/* ---------------------------------------------------------- 31 muharrir */

function useHero31() {
  const { sections, patchSection } = useApp();
  const hero = sections.find((section) => section.type === "hero");
  return { patch: (data: Record<string, string>) => hero && patchSection(hero.id, data) };
}
const words = { title: "Zamonaviy kiyimlar\nhar doim olamda", text: "Yangi kolleksiya endi onlayn do‘konda", button: "Kolleksiyani ko‘rish" };

function EditorBase({ dim }: { dim?: boolean }) {
  const { toast } = useApp();
  const [slide, setSlide] = useState(0);
  const cats: [string, IconType][] = [["Ayollar\nkiyimi", TeeIcon], ["Erkaklar\nkiyimi", TeeIcon], ["Poyabzal", Rows3], ["Aksessuar", BagIcon]];
  const tabs: [string, IconType, string][] = [["Bo‘limlar", Rows3, "/m/p/31/2"], ["Uslub", Palette, "/m/p/58/1"], ["Mahsulotlar", BagIcon, "/m/p/59/1"], ["Yordam", CircleQuestionMark, "/m/p/65/1"]];
  return (
    <Scr dim={dim} time="14:25" className="bg-[#f4f8ff]">
      <div className="phone-top flex h-[52px] shrink-0 items-center bg-white pl-[15px] pr-[14px] text-[18px] font-semibold tracking-[-0.05em]"><Logo size={30} wordmark={false} /><span className="ml-[7px]">Sayt Studio</span><span className="ml-auto flex items-center gap-[19px]"><button type="button" aria-label="Orqaga qaytarish" onClick={() => toast("info", "Qaytariladigan o‘zgarish yo‘q")} className="text-[#7a86a3]"><Undo2 className="size-[21px]" strokeWidth={2.1} /></button><button type="button" aria-label="Oldinga qaytarish" onClick={() => toast("info", "Takrorlanadigan o‘zgarish yo‘q")}><Redo2 className="size-[21px]" strokeWidth={2.1} /></button><Link href="/m/p/69/3" aria-label="Ko‘rish"><Eye className="size-[23px]" strokeWidth={2} /></Link><button type="button" onClick={() => toast("success", "Saqlandi")} className="h-[35px] rounded-[9px] bg-primary px-[19px] text-[15.500px] font-medium tracking-[-0.03em] text-white">Saqlash</button></span></div>
      <Link href="/m/p/69/1" className="mx-[9px] flex h-[45px] shrink-0 items-center gap-[11px] rounded-b-[13px] border border-t-0 border-[#e3ebf8] bg-white px-[11px] text-[16px] font-medium tracking-[-0.04em]"><Rows3 className="size-[20px]" strokeWidth={2} />ModaUZ<span className="flex h-[28px] items-center gap-[4px] rounded-[9px] bg-[#d8f7dc] px-[9px] text-[14px] text-[#0c6a2c]"><Check className="size-[15px]" strokeWidth={2.6} />Chop etilgan</span><ChevronDown className="size-[21px]" /></Link>
      <div className="scroll relative flex min-h-0 flex-1 flex-col pt-[18px]">
        <div className="mx-[18px] shrink-0 overflow-hidden rounded-t-[14px] bg-white shadow-[0_3px_14px_rgba(40,80,170,0.1)]">
          <div className="relative flex h-[57px] items-center justify-center text-[21px] font-bold tracking-[-0.045em]"><Menu className="absolute left-[21px] size-[25px]" strokeWidth={2.1} />ModaUZ<span className="absolute right-[24px]"><BagIcon className="size-[26px]" strokeWidth={2} /><span className="absolute -right-[7px] -top-[5px] grid size-[17px] place-items-center rounded-full bg-[#0a63ff] text-[10.500px] font-semibold tracking-normal text-white">2</span></span></div>
          <div className="relative h-[273px] overflow-hidden bg-[linear-gradient(100deg,#34435a,#4c5b74)] text-white"><img src={ph("slate")} alt="" className="absolute right-0 top-0 h-full w-[52%] object-cover object-top" style={{ maskImage: "linear-gradient(90deg,transparent,black 24%)", WebkitMaskImage: "linear-gradient(90deg,transparent,black 24%)" }} />
            <div className="absolute left-[24px] top-[38px]"><b className="block text-[28px] leading-[1.13] tracking-[-0.045em]">Zamonaviy<br />kiyimlar<br />har doim olamda</b><p className="mt-[12px] text-[14.500px] leading-[1.35]">Yangi kolleksiya endi<br />onlayn do‘konda</p><Link href="/m/p/31/3" className="mt-[15px] flex h-[34px] w-fit items-center gap-[12px] whitespace-nowrap rounded-full bg-white px-[16px] text-[13.800px] font-medium tracking-[-0.03em] text-[#0b1233]">Kolleksiyani ko‘rish<ArrowRight className="size-[17px]" /></Link></div>
            <span className="absolute bottom-[14px] left-[151px] flex gap-[9px]">{[0, 1, 2, 3].map((index) => <button key={index} type="button" aria-label={`Slayd ${index + 1}`} onClick={() => setSlide(index)} className={cn("size-[9px] rounded-full", index === slide ? "bg-white" : "bg-white/50")} />)}</span></div>
        </div>
        <div className="mx-[24px] mt-[15px] grid shrink-0 grid-cols-4 gap-[13px]">{cats.map(([label, Icon], index) => <span key={label} className="flex h-[87px] flex-col items-center whitespace-pre-line rounded-[12px] border border-[#e0e9f8] bg-[#f1f6ff] pt-[10px] text-center text-[12.500px] font-medium leading-[1.25] tracking-[-0.03em]">{index === 2 ? <svg viewBox="0 0 32 26" className="mb-[8px] w-[33px] text-[#0a5cf0]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M2 18c5-1 12-4 17-13l3-1 6 4c1 4 1 8 1 11 0 2-2 3-4 3H4c-2 0-3-2-2-4zM13 13l3 2M16 10l3 2" /></svg> : <Icon className="mb-[6px] size-[29px] text-[#0a5cf0]" strokeWidth={1.9} />}{label}</span>)}</div>
        <div className="mx-[18px] mt-[19px] flex shrink-0 items-center justify-between"><b className="text-[18px] font-semibold tracking-[-0.045em]">Yangi mahsulotlar</b><Link href="/m/p/59/1" className="flex items-center gap-[7px] text-[13.500px] text-[#0a5cf0]">Barchasini ko‘rish<ArrowRight className="size-[16px]" /></Link></div>
        <div className="mt-[12px] flex shrink-0 gap-[10px] pl-[24px]">{["a-hood", "c-cam", "a-denim"].map((image, index) => <span key={image} className="relative h-[90px] w-[163px] shrink-0 overflow-hidden rounded-[10px] bg-[#eef0f4]"><img src={index === 1 ? "/design/p/blazer.jpg" : ph(image)} alt="" className="size-full object-cover object-top" /><Heart className="absolute right-[10px] top-[10px] size-[20px]" /></span>)}</div>
      </div>
      {dim ? null : <Link href="/m/p/64/1" className="absolute bottom-[96px] left-1/2 z-30 flex h-[49px] w-[154px] -translate-x-1/2 items-center justify-center gap-[12px] whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#1c7dff,#0056f5)] text-[17.500px] font-medium tracking-[-0.03em] text-white shadow-[0_8px_20px_rgba(0,80,240,0.35)]"><Send className="size-[23px]" strokeWidth={2} />Chop etish</Link>}
      <nav className="relative z-20 flex h-[84px] shrink-0 justify-between rounded-t-[16px] bg-white px-[14px] pt-[4px] shadow-[0_-3px_14px_rgba(40,80,170,0.08)]">{tabs.map(([label, Icon, href], index) => <Link key={label} href={href} className={cn("flex h-[56px] w-[86px] flex-col items-center justify-center gap-[5px] rounded-[10px] text-[13px] font-medium tracking-[-0.035em]", index === 0 && "bg-[#e5efff] text-[#0a52d6]")}><Icon className="size-[25px]" strokeWidth={1.9} />{label}</Link>)}</nav>
    </Scr>
  );
}
export const Editor31 = () => <EditorBase />;

export function Sections31() {
  const { toast } = useApp();
  const [off, setOff] = useState<string[]>([]);
  const [list, setList] = useState<[string, IconType][]>([["Asosiy qism (Hero)", House], ["Kategoriyalar", Grid2x2], ["Yangi mahsulotlar", BagIcon], ["Aksiyalar", Star], ["Biz haqimizda", ImageIcon], ["Aloqa", Phone]]);
  const [held, setHeld] = useState("");
  const drop = (to: string) => { if (!held || held === to) return; const rest = list.filter(([label]) => label !== held); const at = list.findIndex(([label]) => label === to); const item = list.find(([label]) => label === held); if (item) { setList([...rest.slice(0, at), item, ...rest.slice(at)]); toast("success", "Tartib saqlandi"); } setHeld(""); };
  return (
    <div className="relative h-full"><EditorBase dim /><Veil />
      <Sheet top={292} title={<span className="text-[21px]">Bo‘limlar</span>} sub={<span className="whitespace-nowrap text-[13px] tracking-[-0.03em]">Saytingiz bo‘limlarini tartiblang va boshqaring.</span>} icon={Layers} close="/m/p/31/1" pad={16} className="phone [&>header>svg]:mt-[4px] [&>header>svg]:size-[32px]">
        <div className="mt-[21px] flex flex-col gap-[7.500px]">{list.map(([label, Icon], index) => <div key={label} draggable onDragStart={() => setHeld(label)} onDragOver={(event) => event.preventDefault()} onDrop={() => drop(label)} className={cn(card, "flex h-[45px] shrink-0 items-center rounded-[11px] pl-[7px] pr-[18px] text-[15.500px] font-medium tracking-[-0.035em] !shadow-[0_1px_6px_rgba(40,80,170,0.06)]", index === 0 && "mb-[6px]")}><Grip className="size-[18px] cursor-grab" strokeWidth={2.2} />{label.startsWith("Asosiy") ? <Thumb src="/design/hero-clean.jpg" w={61} h={35} r={7} className="ml-[4px] object-[88%_0]" /> : <Icon className="ml-[18px] mr-[21px] size-[25px] text-[#0a5cf0]" strokeWidth={2} />}<span className="ml-[15px] flex-1">{label}</span><Toggle on={!off.includes(label)} onChange={(next) => setOff(next ? off.filter((item) => item !== label) : [...off, label])} label={label} w={42} /></div>)}</div>
        <Btn href="/m/p/57/1" look="line" icon={Plus} h={50} size={17.5} iconSize={23} className="mb-[46px] mt-auto !border-[#c9dbfa] !bg-[#f5f9ff]">Bo‘lim qo‘shish</Btn>
      </Sheet><FadeHome />
    </div>
  );
}

export function Text31() {
  const router = useRouter();
  const { toast } = useApp();
  const { patch } = useHero31();
  const [form, setForm] = useState(words);
  const box = "block w-full resize-none rounded-[11px] border border-[#cfdcf2] bg-white px-[16px] py-[8px] text-[15.500px] leading-[1.35] tracking-[-0.03em] outline-none focus:border-[#1769ff]";
  const count = "absolute bottom-[8px] right-[14px] text-[13.500px]";
  return (
    <div className="relative h-full"><EditorBase dim /><Veil />
      <Sheet top={308} title={<span className="text-[20.500px]">Asosiy matnni tahrirlash</span>} sub={<span className="whitespace-nowrap text-[12.500px] tracking-[-0.035em]">Saytingiz bosh qismidagi matn va tugmani o‘zgartiring.</span>} icon={Type} close="/m/p/31/1" pad={16} className="phone [&>header>svg]:!size-[42px] [&>header>svg]:rounded-[11px] [&>header>svg]:bg-[#e3eeff] [&>header>svg]:p-[9px] [&>header]:pr-[20px]">
        <label className="mt-[30px] block shrink-0 text-[14.500px] font-medium tracking-[-0.03em]">Sarlavha (asosiy matn)<span className="relative mt-[7px] block"><textarea value={form.title} maxLength={60} onChange={(event) => setForm({ ...form, title: event.target.value })} className={cn(box, "h-[61px] font-semibold")} /><span className={count}>{form.title.length} / 60</span></span></label>
        <label className="mt-[21px] block shrink-0 text-[14.500px] font-medium tracking-[-0.03em]">Tavsif (qo‘shimcha matn)<span className="relative mt-[7px] block"><textarea value={form.text} maxLength={120} onChange={(event) => setForm({ ...form, text: event.target.value })} className={cn(box, "h-[60px]")} /><span className={count}>{form.text.length} / 120</span></span></label>
        <label className="mt-[21px] block shrink-0 text-[14.500px] font-medium tracking-[-0.03em]">Tugma matni<input value={form.button} maxLength={30} onChange={(event) => setForm({ ...form, button: event.target.value })} className={cn(box, "mt-[7px] h-[41px]")} /></label>
        <Btn icon={Check} h={50} size={17.5} iconSize={24} className="mb-[46px] mt-auto" onClick={() => { if (!form.title.trim()) return toast("error", "Sarlavha bo‘sh bo‘lmasin"); patch({ title: form.title, text: form.text, button: form.button }); toast("success", "Matn saqlandi"); router.push("/m/p/31/1"); }}>Saqlash</Btn>
      </Sheet><FadeHome />
    </div>
  );
}

/* -------------------------------------------------------- 32 buyurtmalar */

const fresh: [string, string, number, number, string, string][] = [["10456", "Ahmadov Sarvar", 2, 780000, "14:20", "a-hood"], ["10455", "Diyorbek Murodov", 1, 390000, "13:47", "a-black"], ["10454", "Nilufar Ortiqova", 3, 1290000, "12:36", "a-shoe"], ["10453", "Azizbek Karimov", 2, 690000, "11:59", "a-denim"]];
const Fresh = ({ className }: { className?: string }) => <span className={cn("flex h-[28px] items-center gap-[8px] rounded-[9px] bg-[#e1edff] px-[11px] text-[14px] font-medium text-[#0a52d6]", className)}><span className="size-[8px] rounded-full bg-[#0a63ff]" />Yangi</span>;

export function Orders32() {
  const { toast } = useApp();
  const [tab, setTab] = useState("Yangi (4)");
  const [text, setText] = useState("");
  const shown = tab === "Yangi (4)" ? fresh.filter(([id, who]) => `${id} ${who}`.toLowerCase().includes(text.toLowerCase())) : [];
  const tabs: [string, IconType, string][] = [["Bosh sahifa", House, "/m"], ["Buyurtmalar", ShoppingCart, "/m/buyurtmalar"], ["Mahsulotlar", BagIcon, "/m/p/59/1"], ["Statistika", ChartNoAxesColumn, "/m/p/63/1"], ["Menu", User, "/m/p/66/1"]];
  return (
    <Scr time="14:25">
      <div className="phone-top flex h-[50px] shrink-0 items-center pl-[18px] pr-[18px] text-[22px] font-semibold tracking-[-0.05em]"><Logo size={34} wordmark={false} /><span className="ml-[8px]">Sayt Studio</span><Round href="/m/p/54/3" label="Bildirishnomalar" flat className="relative ml-auto"><Bell className="size-[28px]" strokeWidth={1.9} /><span className="absolute right-[2px] top-[2px] grid size-[17px] place-items-center rounded-full bg-[#0a63ff] text-[11px] font-semibold tracking-normal text-white">1</span></Round></div>
      <div className="mt-[12px] flex shrink-0 items-center gap-[16px] px-[25px]"><ShoppingCart className="size-[36px]" strokeWidth={1.9} /><span><h1 className="text-[24px] font-bold leading-[1.2] tracking-[-0.05em]">Buyurtmalar</h1><p className="mt-[2px] text-[15px] tracking-[-0.03em]">Saytingiz orqali kelgan buyurtmalar.</p></span></div>
      <div className="scroll mt-[16px] flex shrink-0 gap-[10px] overflow-x-auto px-[13px] pb-[3px]">{["Yangi (4)", "Jarayonda", "Yetkazilmoqda", "Yakunlangan"].map((label) => <button key={label} type="button" aria-pressed={tab === label} onClick={() => setTab(label)} className={cn("h-[37px] shrink-0 whitespace-nowrap rounded-[11px] border px-[10px] text-[13.500px] font-medium tracking-[-0.04em]", tab === label ? "border-transparent bg-primary !px-[15px] !text-[15.500px] text-white" : "border-[#e0e8f6] bg-white")}>{label}</button>)}</div>
      <div className="mt-[17px] flex shrink-0 gap-[13px] px-[13px]"><label className="flex h-[43px] flex-1 items-center gap-[10px] rounded-[11px] border border-[#dbe4f4] bg-white px-[13px]"><Search className="size-[21px]" strokeWidth={2} /><input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder="Buyurtma yoki mijozni qidirish..." className="min-w-0 flex-1 text-[15px] tracking-[-0.035em] outline-none placeholder:text-[#46506c]" /></label><button type="button" aria-label="Filtr" onClick={() => toast("info", "Filtr: yangilari birinchi")} className="grid h-[43px] w-[45px] place-items-center rounded-[11px] border border-[#dbe4f4] bg-white"><SlidersHorizontal className="size-[21px]" /></button></div>
      <div className="scroll mt-[15px] flex min-h-0 flex-1 flex-col gap-[10px] px-[13px] pb-[8px]">{shown.map(([id, who, count, total, time, image], index) => <Link key={id} href="/m/p/32/2" className={cn(card, "flex h-[100px] shrink-0 gap-[17px] p-[12px] text-[14.500px] leading-[1.36] tracking-[-0.03em]", index === 0 && "!border-[1.800px] !border-[#1769ff] !bg-[#f3f8ff]")}><Thumb src={ph(image)} w={73} h={67} r={10} className="mt-[3px]" /><span className="flex-1"><b className="block text-[16px]">#{id}</b>{who}<span className="block text-[13px] text-[#46506c]">{count} ta mahsulot</span><b className="block text-[18px] leading-[1.25]">{som(total)}</b></span><span className="flex flex-col items-end gap-[6px]">{time}<Fresh className="-mr-[2px]" /></span></Link>)}{shown.length ? null : <p className="py-[50px] text-center text-[15px] text-[#5d6a89]">Buyurtma topilmadi</p>}</div>
      <nav className="relative z-20 flex h-[90px] shrink-0 justify-between border-t border-[#e8eef8] bg-white px-[8px] pt-[7px]">{tabs.map(([label, Icon, href], index) => <Link key={label} href={href} className={cn("relative flex h-[56px] w-[73px] flex-col items-center justify-center gap-[6px] rounded-[11px] text-[12.500px] font-medium tracking-[-0.045em]", index === 1 && "bg-[#e5efff] text-[#0a52d6]")}><Icon className="size-[24px]" strokeWidth={1.9} />{label}{index === 1 ? <span className="absolute right-[13px] top-[-5px] grid size-[20px] place-items-center rounded-full bg-[#0a63ff] text-[12px] font-semibold text-white">4</span> : null}</Link>)}</nav>
    </Scr>
  );
}

export function Order32() {
  const router = useRouter();
  const { orders, setOrderStatus, toast } = useApp();
  const [taken, setTaken] = useState(false);
  const goods: [string, string, string, number][] = [["Hoodie Classic", "Bej, L", "a-hood", 490000], ["Futbolka Basic", "Oq, L", "a-tee", 290000]];
  function accept() {
    const order = orders.find((item) => item.number === "10456");
    if (order) setOrderStatus(order.id, "jarayonda");
    setTaken(true);
    toast("success", "Buyurtma qabul qilindi");
  }
  return (
    <Scr time="14:25">
      <div className="phone-top relative flex h-[50px] shrink-0 items-center justify-center border-b border-[#e8eef8]"><Round href="/m/p/32/1" label="Orqaga" flat className="!absolute left-[13px]"><ArrowLeft className="size-[24px]" strokeWidth={2.1} /></Round><b className="text-[19.500px] font-semibold tracking-[-0.045em]">Buyurtma #10456</b><Round label="Holatni o‘zgartirish" flat className="!absolute right-[11px]" onClick={() => router.push("/m/p/61/3")}><MoreHorizontal className="size-[26px]" strokeWidth={2.4} /></Round></div>
      <div className="scroll flex min-h-0 flex-1 flex-col px-[17px]">
        <div className="mt-[16px] flex shrink-0 items-center justify-between text-[15.500px] tracking-[-0.03em]">{taken ? <Tag2 tone="amber">Jarayonda</Tag2> : <Fresh className="!h-[29px] !text-[15px]" />}10.12.2026, 14:20</div>
        <h2 className="mt-[18px] flex shrink-0 items-center gap-[12px] border-t border-transparent text-[17.500px] font-semibold tracking-[-0.045em]"><User className="size-[25px]" strokeWidth={1.8} />Mijoz ma’lumotlari</h2>
        <div className={cn(card, "mt-[12px] flex h-[114px] shrink-0 gap-[16px] px-[16px] pt-[12px] text-[15px] leading-[1.3] tracking-[-0.035em]")}><span className="mt-[2px] grid size-[49px] shrink-0 place-items-center rounded-full bg-[#e6effd] text-[18px] font-semibold">AS</span><span className="flex-1"><b className="text-[16.500px] font-semibold">Ahmadov Sarvar</b><span className="mt-[5px] flex items-center gap-[9px]"><Phone className="size-[18px]" strokeWidth={1.8} />+998 90 123 45 67</span><span className="mt-[6px] flex items-start gap-[9px] whitespace-nowrap"><MapPin className="size-[19px] shrink-0" strokeWidth={1.8} />Toshkent, Chilonzor tumani,<br />Bunyodkor ko‘chasi, 15-uy</span></span><span className="-ml-[40px] flex gap-[12px]"><a href="https://t.me/+998901234567" target="_blank" rel="noreferrer" aria-label="Telegram"><TelegramTile size={30} round={false} /></a><a href="https://wa.me/998901234567" target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsTile size={30} round={false} /></a></span></div>
        <h2 className="mt-[18px] flex shrink-0 items-center gap-[11px] text-[17.500px] font-semibold tracking-[-0.045em]"><ShoppingCart className="size-[25px]" strokeWidth={1.8} />Buyurtma tarkibi (2 ta)</h2>
        <div className={cn(card, "mt-[10px] shrink-0 px-[6px] !shadow-none")}>{goods.map(([name, meta, image, price]) => <div key={name} className="flex h-[60px] items-center border-b border-[#e8eef8] text-[14.500px] tracking-[-0.035em] last:border-0"><Thumb src={ph(image)} w={50} h={48} r={8} /><span className="ml-[16px] flex-1 leading-[1.35]"><b className="block text-[15px] font-semibold">{name}</b>{meta}</span><span className="rounded-[8px] border border-[#dbe4f4] px-[10px] py-[4px]">1 ta</span><b className="w-[111px] pr-[2px] text-right font-semibold">{som(price)}</b></div>)}</div>
        <div className="mt-[3px] flex h-[53px] shrink-0 items-center justify-between px-[6px] text-[17px] font-medium tracking-[-0.035em]">Jami summa<b className="text-[22px] tracking-[-0.05em]">780 000 so‘m</b></div>
        <div className={cn(card, "shrink-0 px-[14px] !shadow-none")}><div className="flex h-[46px] items-center gap-[19px] text-[14.500px] tracking-[-0.03em] [&>svg]:size-[25px]"><PayDot id="click" /><span className="flex-1">To‘lov turi</span><span className="text-[16px]">Click</span></div><div className="flex h-[46px] items-center gap-[17px] border-t border-[#e8eef8] text-[14.500px] tracking-[-0.03em]"><Truck className="size-[25px]" strokeWidth={1.8} /><span className="flex-1">Yetkazib berish</span><span className="text-[16px]">Kuryer orqali</span></div></div>
        <Btn onClick={accept} disabled={taken} icon={Check} h={47} size={17.5} iconSize={25} className="mt-[21px]">{taken ? "Qabul qilindi" : "Qabul qilish"}</Btn>
        <Btn href="tel:+998901234567" look="line" icon={Phone} h={47} size={17.5} iconSize={24} className="mb-[44px] mt-[12px] !border-[#c9dbfa]">Qo‘ng‘iroq qilish</Btn>
      </div>
    </Scr>
  );
}

export function Lock32() {
  const [torch, setTorch] = useState(false);
  const [time, setTime] = useState("14:25");
  useEffect(() => {
    if (!document.querySelector(".real-phone")) return;
    const tick = () => setTime(new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit", hour12: false }));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 20_000);
    return () => { window.clearTimeout(first); window.clearInterval(id); };
  }, []);
  return (
    <div className="phone relative flex h-full flex-col overflow-hidden bg-[#041a52] !text-white">
      <svg viewBox="0 0 390 825" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <linearGradient id="lk0" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stopColor="#0a7bff" /><stop offset=".38" stopColor="#0a5be6" /><stop offset=".75" stopColor="#05298a" /><stop offset="1" stopColor="#031a5c" /></linearGradient>
          <linearGradient id="lk1" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stopColor="#0b4fd6" /><stop offset=".6" stopColor="#0f86f5" /><stop offset="1" stopColor="#4cc6ff" /></linearGradient>
          <linearGradient id="lk2" x1="0" y1="1" x2=".9" y2="0"><stop offset="0" stopColor="#0667ef" /><stop offset=".5" stopColor="#0a45c4" /><stop offset="1" stopColor="#042270" /></linearGradient>
          <linearGradient id="lk3" x1=".15" y1="0" x2=".5" y2="1"><stop offset="0" stopColor="#8fdcff" /><stop offset=".16" stopColor="#2f93ff" /><stop offset=".5" stopColor="#0a55df" /><stop offset="1" stopColor="#03216f" /></linearGradient>
          <linearGradient id="lk4" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor="#1a8bff" /><stop offset=".3" stopColor="#0a4fd0" /><stop offset="1" stopColor="#021550" /></linearGradient>
          <filter id="lkb"><feGaussianBlur stdDeviation="12" /></filter>
        </defs>
        <rect width="390" height="825" fill="url(#lk0)" />
        <path d="M390 0v430c-60-40-150-60-180-170C190 180 260 60 330 0z" fill="#04195c" opacity=".55" filter="url(#lkb)" />
        <path d="M0 330c50 100 120 155 215 168 80 10 130-40 175-60v387H0z" fill="#031d6b" />
        <path d="M0 250c40 130 130 235 235 246-110 12-190-60-235-150z" fill="url(#lk1)" />
        <path d="M0 345c50 95 120 145 215 152" fill="none" stroke="#7fe0ff" strokeWidth="8" filter="url(#lkb)" />
        <path d="M215 497c60-45 110-70 175-60v180c-70 20-140-10-175-120z" fill="url(#lk2)" opacity=".9" />
        <path d="M0 570c55-60 110-62 170-5 75 70 140 70 220 60v200H0z" fill="url(#lk3)" />
        <path d="M0 572c55-62 110-64 170-7" fill="none" stroke="#b6ebff" strokeWidth="7" filter="url(#lkb)" />
        <path d="M130 825c10-130 110-250 260-270v270z" fill="url(#lk4)" />
      </svg>
      <StatusBar light time="" />
      <div className="relative flex min-h-0 flex-1 flex-col items-center">
        <svg viewBox="0 0 24 28" className="mt-[6px] h-[28px]" fill="currentColor" aria-hidden><rect x="2" y="12" width="20" height="15" rx="4" /><path d="M6.500 13V8a5.500 5.500 0 0 1 11 0v5" fill="none" stroke="currentColor" strokeWidth="2.600" /></svg>
        <p className="mt-[20px] text-[22px] tracking-[-0.02em]">Chor, 10-dekabr</p>
        <b className="mt-[-2px] text-[85px] font-semibold leading-[1.15] tracking-[-0.055em]">{time}</b>
        <Link href="/m/p/32/2" className="mt-[23px] flex h-[99px] w-[364px] items-center gap-[14px] rounded-[21px] bg-[linear-gradient(100deg,rgba(255,255,255,0.86),rgba(190,220,255,0.8))] px-[18px] text-[16px] leading-[1.42] tracking-[-0.03em] text-[#0b1233] backdrop-blur-md"><LogoMark size={43} /><span className="flex-1"><b className="block text-[17px] font-semibold">Sayt Studio</b><b className="block whitespace-nowrap text-[17.500px] font-semibold">Yangi buyurtma: 780 000 so‘m</b>#10456 — Ahmadov Sarvar</span><span className="-ml-[40px] self-start pt-[14px]">hozir</span></Link>
        <div className="mb-[62px] mt-auto flex w-full justify-between px-[41px]"><button type="button" aria-label="Chiroq" aria-pressed={torch} onClick={() => setTorch(!torch)} className={cn("grid size-[53px] place-items-center rounded-full", torch ? "bg-white text-[#0b1233]" : "bg-white/20")}><Flashlight className="size-[27px]" fill="currentColor" strokeWidth={1} /></button><label className="grid size-[53px] cursor-pointer place-items-center rounded-full bg-white/20"><input type="file" accept="image/*" capture="environment" className="sr-only" aria-label="Kamera" /><Camera className="size-[29px]" fill="currentColor" stroke="#2a56b0" strokeWidth={1.500} /></label></div>
      </div>
      <HomeBar light />
    </div>
  );
}
