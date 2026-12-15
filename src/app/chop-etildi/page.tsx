"use client";

import Link from "next/link";
import { Check, Copy, ExternalLink, Globe, QrCode, Send, Share2, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/logo";
import { useApp } from "@/lib/data/store";

export default function PublishedPage() {
  const { slug, toast } = useApp();
  const url = `${slug}.saytstudio.uz`;
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#e7f0ff,transparent_42%),linear-gradient(#f7faff,#eef4ff)] px-6 py-6">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {["#22c55e", "#0060FF", "#a855f7", "#f59e0b", "#ec4899"].map((color, index) => (
          <span key={color} className="absolute h-3 w-6 rounded-full" style={{ background: color, left: `${12 + index * 16}%`, top: 90 + (index % 3) * 18, transform: `rotate(${index * 24}deg)` }} />
        ))}
      </div>
      <div className="relative mx-auto flex max-w-6xl items-center justify-between">
        <Logo />
        <Link href="/studio" className="grid size-10 place-items-center rounded-full bg-white shadow-sm" aria-label="Yopish">×</Link>
      </div>
      <div className="relative mx-auto mt-4 max-w-3xl text-center">
        <span className="mx-auto grid size-[72px] place-items-center rounded-full bg-emerald-500 text-white shadow-[0_10px_30px_rgba(16,185,129,0.35)]"><Check className="size-9" /></span>
        <h1 className="mt-4 text-[44px] font-bold tracking-tight text-ink">Saytingiz internetda!</h1>
        <p className="text-body">Tabriklaymiz! Saytingiz muvaffaqiyatli chop etildi va endilikda hammaga ochiq.</p>
      </div>
      <div className="relative mx-auto mt-8 grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="mx-auto w-full max-w-[520px]">
          <div className="overflow-hidden rounded-t-2xl border-[10px] border-[#2b3344] bg-white shadow-xl">
            <div className="flex h-8 items-center gap-3 border-b px-3 text-[11px]">
              <b>ModaUZ</b>
              <span className="text-primary">Bosh sahifa</span>
              <span className="text-muted">Katalog</span>
              <span className="text-muted">Aksiyalar</span>
              <span className="text-muted">Biz haqimizda</span>
              <span className="text-muted">Aloqa</span>
            </div>
            <div className="grid grid-cols-[0.9fr_1.1fr]">
              <div className="p-4">
                <div className="text-[11px] text-primary">— Yangi kolleksiya</div>
                <div className="mt-1 text-[22px] font-bold leading-tight">Zamonaviy kiyimlar to&apos;plami</div>
                <p className="mt-1 text-[11px] text-muted">Ayollar va erkaklar uchun sifatli, zamonaviy va qulay kiyimlar.</p>
                <span className="mt-3 inline-flex rounded-full bg-primary px-3 py-1.5 text-[11px] text-white">Katalogni ko&apos;rish →</span>
              </div>
              <div className="grid grid-cols-2">
                <div className="min-h-[180px] bg-cover bg-center" style={{ backgroundImage: "url(/photos/man.jpg)" }} />
                <div className="min-h-[180px] bg-cover bg-center" style={{ backgroundImage: "url(/photos/woman.jpg)" }} />
              </div>
            </div>
          </div>
          <div className="mx-auto h-3 w-[86%] rounded-b-xl bg-[#1f2633]" />
          <div className="mx-auto h-2 w-40 rounded-b-2xl bg-[#151922]" />
        </div>
        <div>
          <button onClick={() => { navigator.clipboard.writeText(url); toast("success", "Manzil nusxalandi"); }} className="flex h-14 w-full items-center justify-between rounded-2xl border border-line bg-white px-4 text-[15px] shadow-sm">
            <span className="inline-flex items-center gap-2"><LinkIcon /> {url}</span>
            <Copy className="size-4 text-muted" />
          </button>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link href={`/s/${slug}`} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white"><ExternalLink className="size-4" /> Saytni ochish</Link>
            <button onClick={() => toast("info", "Ulashish oynasi")} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white font-semibold"><Share2 className="size-4" /> Ulashish</button>
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
            <span className="text-sm text-muted">Tez ulashish:</span>
            {[
              ["Telegram", "#2AABEE"],
              ["Instagram", "#E1306C"],
              ["WhatsApp", "#25D366"],
            ].map(([name, color]) => (
              <button key={name} onClick={() => toast("info", name)} className="text-center text-[11px] text-muted">
                <span className="mx-auto mb-1 grid size-10 place-items-center rounded-full text-white" style={{ background: color }}><Send className="size-4" /></span>
                {name}
              </button>
            ))}
            <span className="mx-1 h-10 w-px bg-line" />
            <button onClick={() => toast("info", "QR kod")} className="text-center text-[11px] text-muted">
              <span className="mx-auto mb-1 grid size-10 place-items-center rounded-xl border"><QrCode className="size-4" /></span>
              QR kod
            </button>
          </div>
        </div>
      </div>
      <h2 className="relative mt-10 text-center text-[28px] font-bold">Keyingi qadamlar</h2>
      <div className="relative mx-auto mt-4 grid max-w-6xl gap-3 md:grid-cols-3">
        {[
          ["/kabinet/telegram", "Telegram bildirishnomani ulang", "Yangi buyurtmalar haqida darhol Telegramda xabar oling.", "bg-sky-100 text-sky-600"],
          ["/studio/domen", "Domen ulang", "O'z domeningizni (masalan, modauz.uz) ulab, brendingizni mustahkamlang.", "bg-emerald-100 text-emerald-600"],
          ["/studio/mahsulot", "Mahsulot qo'shing", "Katalogingizni to'ldirib, savdoni boshlang.", "bg-violet-100 text-violet-600"],
        ].map(([href, title, text, tone]) => (
          <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm">
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}>{href.includes("telegram") ? <Send className="size-5" /> : href.includes("domen") ? <Globe className="size-5" /> : <ShoppingBag className="size-5" />}</span>
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="mt-0.5 block text-sm text-muted">{text}</span>
            </span>
            <span className="ml-auto text-muted">›</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function LinkIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.07 0l1.41-1.41a5 5 0 0 0-7.07-7.07L10 5" /><path d="M14 11a5 5 0 0 0-7.07 0L5.5 12.43a5 5 0 0 0 7.07 7.07L14 19" /></svg>;
}
