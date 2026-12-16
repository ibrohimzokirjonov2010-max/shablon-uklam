"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  CircleHelp,
  CreditCard,
  ExternalLink,
  Home,
  LayoutGrid,
  Megaphone,
  Palette,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Tag,
  Users,
} from "lucide-react";
import { Logo } from "./logo";
import { photos } from "@/lib/data/seed";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";

const items = [
  { href: "/kabinet", label: "Saytlarim", icon: LayoutGrid },
  { href: "/studio/buyurtmalar", label: "Buyurtmalar", icon: ShoppingBag, badge: "12" },
  { href: "/studio/mijozlar", label: "Mijozlar", icon: Users },
  { href: "/studio/statistika", label: "Analitika", icon: BarChart3 },
  { href: "/studio/tarif", label: "Tarif", icon: CreditCard },
  { href: "/studio/akkaunt", label: "Sozlamalar", icon: Settings },
  { href: "/studio/yordam", label: "Yordam", icon: CircleHelp },
];

export function CabinetShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { account } = useApp();
  return (
    <div className="flex min-h-screen bg-[#f4f7fb]">
      <aside className="sticky top-0 flex h-screen w-[210px] shrink-0 flex-col border-r border-line bg-white px-3 py-4">
        <Link href="/" className="px-2 pb-4">
          <Logo size={30} compact />
        </Link>
        <nav className="space-y-1">
          {items.map((item) => {
            const active = item.href === "/kabinet" ? pathname === "/kabinet" || pathname.startsWith("/kabinet/") : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-10 items-center gap-2.5 rounded-xl px-3 text-[14px] font-medium",
                  active ? "bg-primary-soft text-primary" : "text-body hover:bg-slate-50",
                )}
              >
                <Icon className="size-[18px]" strokeWidth={1.75} />
                <span className="flex-1">{item.label}</span>
                {item.badge ? (
                  <span className="rounded-full bg-primary-soft px-1.5 text-[11px] font-semibold text-primary">{item.badge}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex items-center gap-2 rounded-2xl border border-line px-2 py-2">
          <Image src={photos.man} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-ink">{account.name}</div>
            <div className="text-[11px] text-muted">Pro tarif</div>
          </div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

const storeNav = [
  { href: "/kabinet", label: "Bosh sahifa", icon: Home, exact: true },
  { href: "/studio/buyurtmalar", label: "Buyurtmalar", icon: ShoppingBag, badge: "12" },
  { href: "/studio/mahsulotlar", label: "Mahsulotlar", icon: ShoppingCart },
  { href: "/studio/mijozlar", label: "Mijozlar", icon: Users },
  { href: "/kabinet/aksiyalar?tab=aksiya", label: "Marketing", icon: Megaphone },
  { href: "/kabinet/aksiyalar", label: "Aksiyalar", icon: Tag },
  { href: "/studio", label: "Dizayn", icon: Palette },
  { href: "/kabinet/telegram", label: "Sozlamalar", icon: Settings },
];

export function StoreShell({
  title,
  subtitle,
  activeHref = "/kabinet/aksiyalar",
  children,
}: {
  title: string;
  subtitle?: string;
  activeHref?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#eef3f8]">
      <style>{`nextjs-portal{display:none!important}`}</style>
      <aside className="flex h-screen w-[228px] shrink-0 flex-col border-r border-line bg-white px-3 py-3.5">
        <div className="px-1.5 pb-3">
          <Logo size={28} compact />
        </div>
        <div className="mb-3 flex items-center gap-2 rounded-xl border border-line bg-white px-2.5 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
            <Store className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold text-ink">ModaUZ</div>
            <div className="truncate text-[11px] text-muted">modauz.uz</div>
          </div>
          <ExternalLink className="size-3.5 shrink-0 text-muted" />
        </div>
        <nav className="space-y-0.5">
          {storeNav.map((item) => {
            const active = item.href === activeHref;
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex h-9 items-center gap-2.5 rounded-xl px-2.5 text-[13px] font-medium",
                  active ? "bg-primary-soft text-primary" : "text-body hover:bg-slate-50",
                )}
              >
                <Icon className="size-[17px]" />
                <span className="flex-1">{item.label}</span>
                {item.badge ? (
                  <span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl bg-[#f3f7ff] p-3">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-white">
              <Sparkles className="size-4" />
            </span>
            <div>
              <div className="text-[13px] font-semibold text-ink">Biznes tarifi</div>
              <div className="text-[11px] text-muted">31.12.2026 gacha</div>
            </div>
          </div>
          <div className="mt-3 space-y-2 text-[11px]">
            <div>
              <div className="mb-1 flex justify-between text-body">
                <span>Mahsulotlar</span>
                <span className="font-medium text-ink">24 / 200</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white">
                <div className="h-full w-[12%] rounded-full bg-primary" />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-body">
                <span>Rasmlar</span>
                <span className="font-medium text-ink">1.2 / 5 GB</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white">
                <div className="h-full w-[24%] rounded-full bg-primary" />
              </div>
            </div>
          </div>
          <Link
            href="/studio/tarif"
            className="mt-3 flex h-8 items-center justify-center gap-1.5 rounded-lg bg-white text-[12px] font-semibold text-primary ring-1 ring-primary/20"
          >
            <Sparkles className="size-3.5" />
            Tarifni yangilash
          </Link>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-white px-5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary">
            <Megaphone className="size-4" />
          </span>
          <div className="min-w-0">
            <div className="text-[15px] font-semibold leading-tight text-ink">{title}</div>
            {subtitle ? <div className="text-[12px] text-muted">{subtitle}</div> : null}
          </div>
          <div className="ml-auto flex items-center gap-2.5">
            <button className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-50" aria-label="Bildirishnomalar">
              <Bell className="size-[18px]" />
            </button>
            <button className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-50" aria-label="Yordam">
              <CircleHelp className="size-[18px]" />
            </button>
            <div className="flex items-center gap-2 pl-1">
              <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">D</span>
              <span className="text-[13px] font-medium text-ink">Do&apos;kon egasi</span>
            </div>
          </div>
        </header>
        <div className="min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
