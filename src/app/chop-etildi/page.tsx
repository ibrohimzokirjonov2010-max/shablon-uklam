"use client";

import { useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { ArrowRight, Check, Copy, ExternalLink, Globe, Heart, Link2, Search, Share2, ShoppingCart, X } from "lucide-react";
import { BagIcon, HangerIcon, Laptop, TelegramIcon, WhatsappIcon } from "@/components/icons";
import { InstagramIcon } from "@/components/brand-icons";
import { Logo } from "@/components/logo";
import { Modal } from "@/components/ui";
import { Storefront } from "@/components/storefront";
import { useSite } from "@/lib/own";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

/** left %, top px, colour, turn, dot */
const confetti: [number, number, string, number, boolean?][] = [
  [29.3, 49, "#16c274", 35], [38.3, 43, "#ffc928", 50], [41.4, 79, "#5c9dff", 45, true], [44.7, 25, "#22c7e8", 30, true],
  [25.2, 102, "#2b8cf7", -30], [21, 97, "#ffc11a", 40, true], [28.8, 148, "#9a63f5", -50], [54.6, 25, "#22c7e8", 60, true],
  [57.3, 79, "#16c274", 45, true], [60.4, 43, "#8a55f0", -35], [68.3, 46, "#16c274", -50], [75, 96, "#ffc928", -60],
  [71.3, 114, "#2b8cf7", 45, true], [69.8, 154, "#2b8cf7", 35],
];

const steps = [
  { href: "/kabinet/telegram", title: "Telegram bildirishnomani ulang", text: "Yangi buyurtmalar haqida darhol Telegramda xabar oling.", tone: "bg-[#c9e8fe]", icon: <span className="grid size-[46px] place-items-center rounded-[11px] bg-[linear-gradient(180deg,#35b1f5,#1596e6)] text-white"><TelegramIcon className="size-[27px]" /></span> },
  { href: "/studio/domen", title: "Domen ulang", text: "O'z domeningizni (masalan, biznesingiz.uz) ulab, brendingizni mustahkamlang.", tone: "bg-[#d3f9e4]", icon: <Globe className="size-[38px] text-[#0eb04d]" strokeWidth={1.8} /> },
  { href: "/studio/mahsulot", title: "Mahsulot qo'shing", text: "Katalogingizni to'ldirib, savdoni boshlang.", tone: "bg-[#ddd0fb]", icon: <BagIcon className="size-[41px] text-[#5a24d6]" strokeWidth={2} /> },
];

export default function PublishedPage() {
  const { slug, toast, own, online, sections, style, products } = useApp();
  const site = useSite();
  const [qr, setQr] = useState(false);
  const address = site.link;
  const url = `https://${address}`;
  const copy = () => { navigator.clipboard.writeText(url); toast("success", "Manzil nusxalandi"); };
  const share = async () => {
    if (!navigator.share) { copy(); return; }
    try { await navigator.share({ title: site.name, url }); } catch { /* bekor qilindi */ }
  };
  const quick: [string, React.ReactNode, () => void][] = [
    ["Telegram", <span key="t" className="grid size-[40px] place-items-center rounded-full bg-[#1f9be6] text-white"><TelegramIcon className="size-[24px]" /></span>, () => window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}`, "_blank", "noopener")],
    ["Instagram", <span key="i" className="grid size-[40px] place-items-center rounded-[11px] bg-[linear-gradient(45deg,#ffb02e,#ee2a7b_50%,#6228d7)] text-white"><InstagramIcon className="size-[27px]" /></span>, () => { navigator.clipboard.writeText(url); toast("info", "Manzil nusxalandi — Instagram profilingizga qo'ying"); }],
    ["WhatsApp", <span key="w" className="grid size-[40px] place-items-center rounded-full bg-[#1fc24c] text-white"><WhatsappIcon className="size-[28px]" /></span>, () => window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank", "noopener")],
  ];
  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f9fbff,#f1f5fe)] px-4 pb-4 tracking-[-0.04em] text-ink">
      <svg viewBox="0 0 1400 787" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
        <defs><linearGradient id="curve" x1="0" x2="1"><stop stopColor="#cfe0fe" /><stop offset="1" stopColor="#f3f7ff" /></linearGradient><linearGradient id="curve2" x1="1" x2="0"><stop stopColor="#d5e4fe" /><stop offset="1" stopColor="#f5f8ff" /></linearGradient></defs>
        <path d="M0 265C90 150 220 110 360 130c-150 30-290 120-360 320z" fill="url(#curve)" /><path d="M1400 80c-190 0-330 60-400 190 130-40 290 10 400-30z" fill="url(#curve2)" opacity=".6" /><path d="M1400 485c-120 70-200 190-220 302h220z" fill="url(#curve2)" opacity=".7" />
      </svg>
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        {confetti.map(([left, top, color, turn, dot], index) => <span key={index} className="absolute" style={{ left: `${left}%`, top, background: color, transform: `rotate(${turn}deg)`, width: dot ? 9 : 27, height: dot ? 9 : 12, borderRadius: dot ? 2 : "60% 60% 25% 25% / 80% 80% 20% 20%" }} />)}
      </div>
      <div className="relative flex items-center justify-between pt-[15px] sm:px-[10px]">
        <Link href="/kabinet" aria-label="Kabinet"><Logo size={34} /></Link>
        <Link href="/studio" aria-label="Yopish" className="grid size-[36px] place-items-center rounded-[10px] border border-line/70 bg-white shadow-[0_2px_10px_rgba(20,50,120,.06)]"><X className="size-[21px]" strokeWidth={1.6} /></Link>
      </div>
      <div className="relative mx-auto -mt-[40px] text-center">
        <span className="mx-auto grid size-[73px] place-items-center rounded-full bg-[linear-gradient(180deg,#12c65a,#0aae45)] text-white shadow-[0_0_0_16px_rgba(34,197,94,.1),0_0_0_32px_rgba(34,197,94,.05)]"><Check className="size-[46px]" strokeWidth={3.4} /></span>
        <h1 className="mt-[3px] text-[34px] font-bold leading-[1.2] tracking-[-0.055em] sm:text-[43px]">{own && !online ? "Saytingiz tayyor!" : "Saytingiz internetda!"}</h1>
        <p className="mx-auto mt-[6px] max-w-[440px] text-[18.5px] leading-[1.38] text-body">{own && !online ? "Hozircha u faqat shu brauzerda ochiladi. Baza ulangach, havola hammada ishlaydi." : "Tabriklaymiz! Saytingiz muvaffaqiyatli chop etildi va endilikda hammaga ochiq."}</p>
      </div>

      <div className="relative mx-auto mt-[18px] grid max-w-[1070px] items-start gap-6 lg:grid-cols-[500px_1fr] lg:gap-[20px] lg:pl-[20px]">
        <Laptop className="mx-auto w-full max-w-[500px]">
          {own ? <div className="h-[240px] overflow-hidden bg-white" inert><div style={{ zoom: 0.62 }}><Storefront site={{ sections, style, products }} /></div></div> : <div className="relative h-[240px] overflow-hidden bg-[linear-gradient(100deg,#e8f0fe,#cfe0fd)]">
            <div className="flex h-[38px] items-center bg-white pl-[19px] pr-[14px]"><span className="flex items-center gap-[4px] text-[12.5px] font-bold"><HangerIcon className="h-[17px] w-[21px]" /> ModaUZ</span><span className="ml-auto flex gap-[10px] text-[7.5px] font-medium">{["Bosh sahifa", "Katalog", "Aksiyalar", "Biz haqimizda", "Aloqa"].map((item, index) => <span key={item} className={cn("pb-[3px]", index === 0 && "border-b border-primary text-primary")}>{item}</span>)}</span><span className="ml-[15px] flex gap-[9px]"><Search className="size-[10px]" /><Heart className="size-[10px]" /><ShoppingCart className="size-[10px]" /></span></div>
            <img src="/design/st/pair.jpg" alt="" className="absolute -right-[6%] bottom-0 h-[202px] w-[60%] object-cover object-top" style={{ maskImage: "linear-gradient(to right, transparent, black 14%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 14%)" }} />
            <div className="relative pl-[23px] pt-[29px]"><div className="flex items-center gap-[5px] text-[8.5px] font-medium text-[#0a3fd0]"><span className="h-px w-[13px] bg-primary" /> Yangi kolleksiya</div><div className="mt-[7px] text-[21px] font-bold leading-[1.15] tracking-[-0.055em]">Zamonaviy<br />kiyimlar to&apos;plami</div><p className="mt-[8px] text-[8.5px] leading-[1.5] text-body">Ayollar va erkaklar uchun sifatli,<br />zamonaviy va qulay kiyimlar.</p><span className="mt-[12px] inline-flex h-[23px] items-center gap-[5px] rounded-[5px] bg-primary px-[13px] text-[8.5px] font-medium text-white">Katalogni ko&apos;rish <ArrowRight className="size-[9px]" /></span></div>
          </div>}
        </Laptop>
        <div className="lg:pt-[8px]">
          <div className="flex h-[53px] items-center rounded-[13px] border border-[#cfdcf5] bg-white pl-[22px] pr-[12px] shadow-[0_4px_16px_rgba(20,50,120,.05)] lg:mr-[13px]"><Link2 className="size-[25px]" strokeWidth={1.6} /><span className="ml-[20px] min-w-0 flex-1 truncate text-[20px] font-medium tracking-[-0.045em]">{address}</span><button type="button" aria-label="Nusxa olish" onClick={copy} className="grid size-[39px] place-items-center rounded-[10px] bg-[#e6eefd] text-primary"><Copy className="size-[21px]" strokeWidth={1.8} /></button></div>
          <div className="mt-[16px] grid grid-cols-[1.09fr_1fr] gap-[12px] text-[16.5px] font-medium lg:mr-[13px]"><Link href={`/s/${slug || "moda-uz"}`} className="flex h-[49px] items-center justify-center gap-[12px] rounded-[10px] bg-primary text-white"><ExternalLink className="size-[22px]" strokeWidth={1.7} /> Saytni ochish</Link><button type="button" onClick={share} className="flex h-[49px] items-center justify-center gap-[12px] rounded-[10px] border border-[#c6d5f2] bg-white"><Share2 className="size-[22px]" strokeWidth={1.7} /> Ulashish</button></div>
          <div className="mt-[18px] flex flex-wrap items-center justify-center gap-x-[25px] gap-y-3 rounded-[13px] border border-line/60 bg-white/80 p-[17px_18px_15px] text-[12.5px] font-medium shadow-[0_4px_16px_rgba(20,50,120,.05)] sm:flex-nowrap">
            <span className="text-[16px] font-normal text-body">Tez ulashish:</span>
            {quick.map(([name, icon, action]) => <button key={name} type="button" onClick={action} className="text-center"><span className="mx-auto mb-[7px] grid size-[58px] place-items-center rounded-[13px] bg-white shadow-[0_3px_12px_rgba(20,50,120,.1)]">{icon}</span>{name}</button>)}
            <span className="hidden h-[76px] w-px bg-[#cfd9ec] sm:block" />
            <button type="button" onClick={() => setQr(true)} className="text-center"><span className="mx-auto mb-[7px] grid size-[58px] place-items-center rounded-[13px] bg-white shadow-[0_3px_12px_rgba(20,50,120,.1)]"><QRCodeSVG value={url} size={47} /></span>QR kod</button>
          </div>
        </div>
      </div>

      <h2 className="relative mt-[13px] text-center text-[29px] font-bold tracking-[-0.055em]">Keyingi qadamlar</h2>
      <div className="relative mx-auto mt-[12px] grid max-w-[1200px] gap-[22px] md:grid-cols-3">
        {steps.map((step) => (
          <Link key={step.href} href={step.href} className="flex min-h-[119px] items-start rounded-[16px] border border-line/60 bg-white p-[17px] shadow-[0_5px_20px_rgba(20,50,120,.07)] hover:border-primary/40">
            <span className={cn("grid size-[59px] shrink-0 place-items-center rounded-[13px]", step.tone)}>{step.icon}</span>
            <span className="ml-[15px] flex-1"><span className="block text-[16.5px] font-bold leading-[1.45] tracking-[-0.055em]">{step.title}</span><span className="mt-[3px] block max-w-[215px] text-[14.5px] leading-[1.42] text-body">{step.text}</span></span>
            <span className="ml-[8px] grid size-[36px] shrink-0 place-items-center self-center rounded-[10px] bg-[#f1f5fe]"><ArrowRight className="size-[20px]" strokeWidth={1.8} /></span>
          </Link>
        ))}
      </div>
      <Modal open={qr} onClose={() => setQr(false)} title="QR kod" width={320}><div className="flex flex-col items-center gap-3"><QRCodeSVG value={url} size={230} /><span className="text-[14px] font-medium">{address}</span></div></Modal>
    </div>
  );
}
