"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  MoreHorizontal,
  Package,
  ShoppingBag,
  Store,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

export function Phone({
  children,
  caption,
}: {
  children: React.ReactNode;
  caption?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[40px] border-[10px] border-black bg-white shadow-lg">
        <div className="flex h-12 items-end justify-between px-6 pb-1 text-[12px] font-semibold">
          <span>13:37</span>
          <span className="absolute left-1/2 top-2 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <span>5G</span>
        </div>
        <div className="h-[calc(100%-48px)]">{children}</div>
      </div>
      {caption ? <div className="max-w-[360px] text-center text-sm text-muted">{caption}</div> : null}
    </div>
  );
}

export function Board({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen flex-wrap items-start justify-center gap-8 bg-[#f1f5f9] p-8">{children}</div>;
}

const tabs = [
  { href: "/m", label: "Bosh sahifa", icon: Home },
  { href: "/m/buyurtmalar", label: "Buyurtmalar", icon: ShoppingBag },
  { href: "/m/sayt", label: "Sayt", icon: Store },
  { href: "/m/mahsulotlar", label: "Mahsulotlar", icon: Package },
  { href: "/m/yana", label: "Yana", icon: MoreHorizontal },
];

export function TabBar({ active }: { active?: string }) {
  const pathname = usePathname();
  return (
    <nav className="absolute inset-x-0 bottom-0 flex h-[72px] items-start justify-around border-t border-line bg-white pt-2">
      {tabs.map((tab) => {
        const on = active ? active === tab.href : pathname === tab.href;
        const Icon = tab.icon;
        return (
          <Link key={tab.href} href={tab.href} className={cn("flex w-16 flex-col items-center gap-1 text-[10px]", on ? "text-primary" : "text-muted")}>
            <Icon className="size-5" />
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppScreen({
  children,
  tab,
  title,
}: {
  children: React.ReactNode;
  tab?: string;
  title?: string;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#f7f9fc]">
      <div className="flex items-center justify-between px-4 py-2">
        <Logo size={26} compact />
        {title ? <div className="text-sm font-semibold">{title}</div> : <span />}
        <span className="grid size-8 place-items-center rounded-full bg-primary text-xs text-white">A</span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-4 pb-24">{children}</div>
      <TabBar active={tab} />
    </div>
  );
}

export function Sheet({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 max-h-[75%] overflow-auto rounded-t-[24px] bg-white p-4 shadow-lg">
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />
      <div className="mb-3 font-semibold">{title}</div>
      {children}
    </div>
  );
}
