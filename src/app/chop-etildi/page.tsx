"use client";

import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { useApp } from "@/lib/data/store";

export default function PublishedPage() {
  const { slug, toast } = useApp();
  const url = `${slug}.saytstudio.uz`;
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9fc] px-6">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
        {["#0060FF", "#16A34A", "#F59E0B", "#7C3AED"].map((color, index) => (
          <span key={color} className="absolute size-2 rounded-full" style={{ background: color, left: `${15 + index * 20}%`, top: 40, animation: "ss-confetti 2.8s ease-in infinite" }} />
        ))}
      </div>
      <div className="relative max-w-lg text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-success"><Check className="size-8" /></span>
        <h1 className="mt-4 text-[36px] font-bold tracking-tight text-ink">Saytingiz internetda!</h1>
        <button
          onClick={() => { navigator.clipboard.writeText(url); toast("success", "Manzil nusxalandi"); }}
          className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm"
        >
          {url} <Copy className="size-4" />
        </button>
        <div className="mt-5 flex justify-center gap-2">
          <Link href={`/s/${slug}`} className="inline-flex h-11 items-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-white">Saytni ochish</Link>
          <button onClick={() => toast("info", "Ulashish oynasi")} className="h-11 rounded-[10px] border border-line bg-white px-5 text-sm font-medium">Ulashish</button>
        </div>
        <div className="mt-6 grid gap-2 text-left sm:grid-cols-3">
          {[
            ["Telegram bildirishnoma", "/kabinet/telegram"],
            ["Domen ulang", "/studio/domen"],
            ["Mahsulot qo'shing", "/studio/mahsulot"],
          ].map(([label, href]) => (
            <Link key={label} href={href} className="rounded-2xl border border-line bg-white p-3 text-sm font-medium text-ink">{label}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
