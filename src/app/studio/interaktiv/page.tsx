"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Hand,
  Layers,
  Link2,
  MoreHorizontal,
  MousePointer2,
  Plus,
  Settings2,
  Trash2,
  Type,
} from "lucide-react";
import { EditorTop, V2Rail } from "@/components/editor-shell";
import { photos } from "@/lib/data/seed";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";

const states = [
  { id: "idle", label: "Oddiy holat", hint: "standard", icon: Layers },
  { id: "hover", label: "Ustiga borilganda", hint: "hover", icon: MousePointer2 },
  { id: "active", label: "Tanlanganda", hint: "active", icon: MousePointer2 },
  { id: "drag", label: "Sudralmoqda", hint: "dragging", icon: Hand },
  { id: "hidden", label: "Yashirilgan", hint: "hidden", icon: EyeOff },
];

const cards = [
  { name: "Xudi (Hoodie)", price: 299000, was: 390000, off: 20, image: photos.hoodie },
  { name: "Kurtka", price: 499000, image: photos.man },
  { name: "Ko'ylak", price: 339000, was: 399000, off: 15, image: photos.dress },
];

export default function Page() {
  const [active, setActive] = useState("active");
  return (
    <div className="flex h-screen flex-col bg-[#f3f6fb]">
      <EditorTop />
      <div className="flex min-h-0 flex-1">
        <V2Rail />
        <aside className="flex w-[230px] shrink-0 flex-col border-r border-line bg-white px-4 py-4">
          <div className="flex items-center gap-2 font-semibold text-ink">
            <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary"><Layers className="size-4" /></span>
            Bo&apos;lim holatlari
          </div>
          <p className="mt-1 text-[12px] leading-snug text-muted">Editor canvas&apos;da bo&apos;lim bilan ishlash holatlari (interaction states).</p>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">Holatlar ro&apos;yxati</div>
          <div className="mt-2 space-y-1">
            {states.map((state) => {
              const Icon = state.icon;
              const on = active === state.id;
              return (
                <button key={state.id} type="button" onClick={() => setActive(state.id)} className={cn("flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left", on ? "bg-primary text-white" : "hover:bg-slate-50")}>
                  <span className={cn("grid size-8 place-items-center rounded-lg", on ? "bg-white/15" : "bg-slate-100 text-muted")}><Icon className="size-4" /></span>
                  <span>
                    <span className="block text-[13px] font-medium">{state.label}</span>
                    <span className={cn("block text-[11px]", on ? "text-white/80" : "text-muted")}>({state.hint})</span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
        <main className="panel-scroll min-w-0 flex-1 overflow-auto px-5 py-4">
          <div className="flex items-start gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary"><Layers className="size-4" /></span>
            <div>
              <h1 className="text-lg font-bold text-ink">Editor canvas — o&apos;zaro ta&apos;sir holatlari</h1>
              <p className="text-[13px] text-muted">Bo&apos;limlar bilan ishlashdagi asosiy holatlar va ularning ko&apos;rinishi.</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Frame n={1} title="Ustiga borilganda" hot={active === "hover"}>
              <MiniSection chip="gray" outline="dashed" />
            </Frame>
            <Frame n={2} title="Tanlanganda" hot={active === "active"}>
              <MiniSection chip="blue" outline="solid" toolbar />
            </Frame>
            <Frame n={3} title="Element tanlanganda">
              <MiniSection chip="gray" inner />
            </Frame>
            <Frame n={4} title="Sudralmoqda" hot={active === "drag"}>
              <div className="relative">
                <MiniSection chip="gray" lifted />
                <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-primary">
                  <span className="h-0.5 flex-1 bg-primary" />
                  Shu yerga qo&apos;ying
                  <span className="h-0.5 flex-1 bg-primary" />
                </div>
              </div>
            </Frame>
            <Frame n={5} title="Bo'limlar orasida +">
              <div className="flex flex-col items-center gap-3 py-6">
                <GhostRows />
                <div className="flex w-full items-center gap-2">
                  <span className="h-px flex-1 bg-primary/30" />
                  <span className="relative grid size-9 place-items-center rounded-full bg-primary text-white shadow">
                    <Plus className="size-4" />
                    <span className="absolute -top-8 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] text-white">Bo&apos;lim qo&apos;shish</span>
                  </span>
                  <span className="h-px flex-1 bg-primary/30" />
                </div>
                <GhostRows />
              </div>
            </Frame>
            <Frame n={6} title="Yashirilgan bo'lim" hot={active === "hidden"}>
              <div className="relative">
                <MiniSection chip="gray" faded />
                <div className="absolute inset-x-6 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-1 text-[11px] text-white"><EyeOff className="size-3" /> Yashirilgan — saytda ko&apos;rinmaydi</span>
                  <button type="button" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-primary shadow"><Eye className="size-3.5" /> Ko&apos;rsatish</button>
                </div>
              </div>
            </Frame>
          </div>
        </main>
      </div>
    </div>
  );
}

function Frame({ n, title, children, hot }: { n: number; title: string; children: ReactNode; hot?: boolean }) {
  return (
    <section id={`holat-${n}`} className={cn("rounded-2xl border bg-white p-3", hot ? "border-primary" : "border-line")}>
      <div className="mb-2 flex items-center gap-2 text-[13px] font-semibold text-ink">
        <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] text-white">{n}</span>
        {title}
      </div>
      {children}
    </section>
  );
}

function MiniSection({
  chip,
  outline,
  toolbar,
  inner,
  lifted,
  faded,
}: {
  chip: "gray" | "blue";
  outline?: "dashed" | "solid";
  toolbar?: boolean;
  inner?: boolean;
  lifted?: boolean;
  faded?: boolean;
}) {
  return (
    <div className={cn("relative rounded-xl bg-white p-2", lifted && "shadow-lg", faded && "opacity-50")} style={faded ? { backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 6px, rgba(148,163,184,.28) 6px, rgba(148,163,184,.28) 8px)" } : undefined}>
      <span className={cn("absolute left-2 top-0 -translate-y-1/2 rounded px-1.5 py-0.5 text-[10px] font-medium", chip === "blue" ? "bg-primary text-white" : "bg-slate-200 text-slate-600")}>Mahsulotlar</span>
      {toolbar ? (
        <div className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full border border-line bg-white px-1 py-0.5 shadow-sm">
          <ArrowUp className="size-3" /><ArrowDown className="size-3" /><Copy className="size-3" /><Eye className="size-3" /><Trash2 className="size-3 text-danger" /><MoreHorizontal className="size-3" />
        </div>
      ) : null}
      <div className={cn("rounded-lg p-2", outline === "dashed" && "border border-dashed border-sky-300", outline === "solid" && "border-2 border-primary")}>
        <div className="mb-1 flex items-center justify-between text-[11px]">
          <span className="font-semibold">Yangi kolleksiya</span>
          <span className="text-primary">Katalogga o&apos;tish →</span>
        </div>
        {inner ? (
          <div className="mb-1 flex justify-center">
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-1.5 py-0.5 text-[10px] shadow-sm">
              <Type className="size-3" /> Matn <Link2 className="size-3" /> Havola <Settings2 className="size-3" /> Uslub <MoreHorizontal className="size-3" />
            </span>
          </div>
        ) : null}
        <div className="grid grid-cols-3 gap-1.5">
          {cards.map((card, index) => (
            <div key={card.name} className={cn("rounded-lg border bg-white p-1", inner && index === 1 ? "border-primary ring-1 ring-primary" : "border-line")}>
              <div className="relative h-14 overflow-hidden rounded bg-slate-100">
                <Image src={card.image} alt="" fill className="object-cover" sizes="80px" />
                {card.off ? <span className="absolute left-1 top-1 rounded-full bg-red-500 px-1 text-[8px] text-white">−{card.off}%</span> : null}
              </div>
              <div className="mt-1 truncate text-[10px]">{card.name}</div>
              <div className="text-[10px] font-semibold">{som(card.price)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GhostRows() {
  return (
    <div className="w-full space-y-1 opacity-40">
      <div className="h-2 w-1/3 rounded bg-slate-200" />
      <div className="h-8 rounded-lg bg-slate-100" />
    </div>
  );
}
