"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  CreditCard,
  Eye,
  FileText,
  HelpCircle,
  Layers,
  LayoutTemplate,
  Monitor,
  Package,
  Paintbrush,
  Palette,
  Redo2,
  Settings,
  ShoppingBag,
  Smartphone,
  Tablet,
  Undo2,
  Users,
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
      <Link href="/kabinet" className="grid size-8 place-items-center rounded-lg text-muted hover:bg-slate-100" aria-label="Orqaga"><ArrowLeft className="size-4" /></Link>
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

export function ClassicRail() {
  const pathname = usePathname();
  const crm = ["/studio/mijozlar", "/studio/statistika", "/studio/tarif", "/studio/akkaunt"].some((href) => pathname.startsWith(href));
  const stats = ["/studio/statistika", "/studio/tarif", "/studio/akkaunt"].some((href) => pathname.startsWith(href));
  const billing = ["/studio/tarif", "/studio/akkaunt"].some((href) => pathname.startsWith(href));
  const orders = pathname.startsWith("/studio/buyurtmalar") || crm;
  const items: { href: string; label: string; icon: typeof Paintbrush; badge?: string }[] = [
    { href: "/studio/ranglar", label: "Dizayn", icon: Paintbrush },
    { href: "/studio", label: "Bo'limlar", icon: Layers },
    { href: "/studio/sahifalar", label: "Sahifalar", icon: FileText },
    { href: "/studio/mahsulotlar", label: "Mahsulotlar", icon: Package },
  ];
  if (orders) items.push({ href: "/studio/buyurtmalar", label: "Buyurtmalar", icon: ShoppingBag, badge: "4" });
  if (crm) items.push({ href: "/studio/mijozlar", label: "Mijozlar (CRM)", icon: Users });
  if (stats) items.push({ href: "/studio/statistika", label: "Statistika", icon: BarChart3 });
  if (billing) items.push({ href: "/studio/tarif", label: "To'lov va tarif", icon: CreditCard });
  items.push({ href: "/studio/sozlamalar", label: "Sozlamalar", icon: Settings });
  return (
    <aside className="flex w-[210px] shrink-0 flex-col gap-0.5 border-r border-line bg-white px-3 py-3">
      {items.map((item) => {
        const active = pathname === item.href || (item.href === "/studio/sozlamalar" && pathname.startsWith("/studio/akkaunt"));
        const Icon = item.icon;
        return (
          <Link key={item.href} href={item.href} className={cn("flex h-10 items-center gap-2.5 rounded-xl px-3 text-[13.5px] font-medium", active ? "bg-primary-soft text-primary" : "text-body hover:bg-slate-50")}>
            <Icon className="size-4 shrink-0" />
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge ? <span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[10px] font-semibold text-white">{item.badge}</span> : null}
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
