"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Eye,
  LayoutTemplate,
  Monitor,
  Palette,
  Redo2,
  Settings,
  ShoppingBag,
  Smartphone,
  Tablet,
  Undo2,
  HelpCircle,
  Layers,
  FileText,
  Package,
  Paintbrush,
} from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";

export function EditorTop({
  variant = "v2",
  onUndo,
  onRedo,
}: {
  variant?: "v2" | "classic";
  onUndo?: () => void;
  onRedo?: () => void;
}) {
  const { style } = useApp();
  return (
    <header className="flex h-14 items-center gap-2 border-b border-line bg-white px-3">
      <Link href="/kabinet" aria-label="Kabinet"><Logo size={28} compact /></Link>
      <span className="mx-1 h-6 w-px bg-line" />
      <Link href="/studio" className="text-sm font-semibold text-ink">ModaUZ</Link>
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
        ✓ Chop etilgan
      </span>
      <div className="ml-3 hidden items-center rounded-lg bg-slate-100 p-0.5 md:flex">
        <Monitor className="m-1 size-4 text-primary" />
        <Tablet className="m-1 size-4 text-muted" />
        <Smartphone className="m-1 size-4 text-muted" />
      </div>
      <button onClick={onUndo} className="ml-1 grid size-8 place-items-center rounded-lg text-muted hover:bg-slate-100" aria-label="Orqaga"><Undo2 className="size-4" /></button>
      <button onClick={onRedo} className="grid size-8 place-items-center rounded-lg text-muted hover:bg-slate-100" aria-label="Oldinga"><Redo2 className="size-4" /></button>
      <div className="ml-auto flex items-center gap-2">
        <Link href="/studio/korish" className="hidden h-9 items-center gap-1.5 rounded-[10px] border border-line px-3 text-sm font-medium sm:inline-flex">
          <Eye className="size-4" /> Oldindan ko&apos;rish
        </Link>
        {variant === "v2" ? (
          <>
            <Link href="/studio/chop-etish" className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-white">+ Chop etish</Link>
            <Link href="/studio" className="inline-flex h-9 items-center rounded-[10px] border border-line px-3 text-sm font-medium">Saqlash</Link>
          </>
        ) : (
          <Link href="/studio/chop-etish" className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-white">+ Saqlash</Link>
        )}
        <Link href="/studio/yordam" className="grid size-9 place-items-center rounded-full border border-line" aria-label="Yordam"><HelpCircle className="size-4" /></Link>
        <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">A</span>
      </div>
      <span className="sr-only">{style.primary}</span>
    </header>
  );
}

const classicNav = [
  { href: "/studio/ranglar", label: "Dizayn", icon: Paintbrush },
  { href: "/studio", label: "Bo'limlar", icon: Layers },
  { href: "/studio/sahifalar", label: "Sahifalar", icon: FileText },
  { href: "/studio/mahsulotlar", label: "Mahsulotlar", icon: Package },
  { href: "/studio/buyurtmalar", label: "Buyurtmalar", icon: ShoppingBag, badge: "4" },
  { href: "/studio/mijozlar", label: "Mijozlar (CRM)", icon: ShoppingBag },
  { href: "/studio/statistika", label: "Statistika", icon: BarChart3 },
  { href: "/studio/sozlamalar", label: "Sozlamalar", icon: Settings },
];

export function ClassicRail() {
  const pathname = usePathname();
  return (
    <aside className="flex w-[196px] shrink-0 flex-col gap-1 border-r border-line bg-white p-3">
      {classicNav.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link key={item.href} href={item.href} className={cn("flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium", active ? "bg-primary-soft text-primary" : "text-body hover:bg-slate-50")}>
            <Icon className="size-4" /> <span className="flex-1 truncate">{item.label}</span>
            {"badge" in item && item.badge ? <span className="rounded-full bg-primary px-1.5 text-[10px] text-white">{item.badge}</span> : null}
          </Link>
        );
      })}
    </aside>
  );
}

const v2rail = [
  { href: "/studio", icon: LayoutTemplate, label: "Sahifa tuzilmasi" },
  { href: "/studio/ranglar", icon: Palette, label: "Uslub" },
  { href: "/studio/mahsulotlar", icon: ShoppingBag, label: "Mahsulotlar" },
  { href: "/studio/statistika", icon: BarChart3, label: "Statistika" },
  { href: "/studio/sozlamalar", icon: Settings, label: "Sozlamalar" },
];

export function V2Rail() {
  const pathname = usePathname();
  return (
    <aside className="flex w-[64px] shrink-0 flex-col items-center gap-1 border-r border-line bg-white py-3">
      {v2rail.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link key={item.href} href={item.href} title={item.label} className={cn("grid size-10 place-items-center rounded-xl", active ? "bg-primary text-white" : "text-muted hover:bg-slate-100")}>
            <Icon className="size-4" />
          </Link>
        );
      })}
    </aside>
  );
}
