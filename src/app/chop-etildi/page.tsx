"use client";

import Link from "next/link";
import { Check, Copy, ExternalLink } from "lucide-react";
import { Logo } from "@/components/logo";
import { useApp } from "@/lib/data/store";

export default function PublishedPage() {
  const { slug, toast } = useApp();
  const url = `${slug}.saytstudio.uz`;
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f8ff] px-6 py-8">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Logo />
        <Link href="/studio" className="grid size-9 place-items-center rounded-full bg-white" aria-label="Yopish">×</Link>
      </div>
      <div className="mx-auto mt-6 max-w-5xl text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-500 text-3xl text-white"><Check /></span>
        <h1 className="mt-4 text-[40px] font-bold tracking-tight text-ink">Saytingiz internetda!</h1>
        <p className="text-body">Tabriklaymiz! Saytingiz muvaffaqiyatli chop etildi va endilikda hammaga ochiq.</p>
      </div>
      <div className="mx-auto mt-8 grid max-w-5xl items-center gap-6 lg:grid-cols-2">
        <div className="rounded-t-2xl border-[12px] border-slate-700 bg-white p-4 shadow-lg">
          <div className="text-lg font-bold">Zamonaviy kiyimlar to&apos;plami</div>
          <p className="text-sm text-muted">Ayollar va erkaklar uchun sifatli kiyimlar.</p>
          <span className="mt-3 inline-flex rounded-full bg-primary px-3 py-1 text-xs text-white">Katalogni ko&apos;rish</span>
        </div>
        <div className="text-left">
          <button onClick={() => { navigator.clipboard.writeText(url); toast("success", "Manzil nusxalandi"); }} className="flex w-full items-center justify-between rounded-2xl border bg-white px-4 py-3">
            <span>{url}</span><Copy className="size-4" />
          </button>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link href={`/s/${slug}`} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white"><ExternalLink className="size-4" /> Saytni ochish</Link>
            <button onClick={() => toast("info", "Ulashish")} className="h-12 rounded-xl border bg-white font-semibold">Ulashish</button>
          </div>
          <div className="mt-4 rounded-2xl border bg-white p-4">
            <div className="text-sm text-muted">Tez ulashish</div>
            <div className="mt-2 grid grid-cols-4 text-center text-xs">
              {["Telegram", "Instagram", "WhatsApp", "QR kod"].map((name) => <button key={name} onClick={() => toast("info", name)} className="rounded-xl py-2">{name}</button>)}
            </div>
          </div>
        </div>
      </div>
      <h2 className="mt-10 text-center text-2xl font-bold">Keyingi qadamlar</h2>
      <div className="mx-auto mt-4 grid max-w-5xl gap-3 md:grid-cols-3">
        {[
          ["/kabinet/telegram", "Telegram bildirishnomani ulang", "Yangi buyurtmalar haqida darhol xabar oling."],
          ["/studio/domen", "Domen ulang", "O'z domeningizni ulang, brendingizni mustahkamlang."],
          ["/studio/mahsulot", "Mahsulot qo'shing", "Katalogingizni to'ldirib, savdoni boshlang."],
        ].map(([href, title, text]) => (
          <Link key={href} href={href} className="rounded-2xl border bg-white p-4 text-left">
            <div className="font-semibold">{title}</div>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
