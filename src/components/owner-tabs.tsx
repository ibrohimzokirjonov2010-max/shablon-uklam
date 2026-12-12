"use client";

import Link from "next/link";
import { Home, MoreHorizontal, Package, ShoppingBag, Store } from "lucide-react";
import { cn } from "@/lib/cn";

const tabs = [
  { id: "home", href: "/m", label: "Bosh sahifa", icon: Home },
  { id: "orders", href: "/m/p/61/1", label: "Buyurtmalar", icon: ShoppingBag },
  { id: "site", href: "/m/p/55/1", label: "Sayt", icon: Store },
  { id: "products", href: "/m/p/59/1", label: "Mahsulotlar", icon: Package },
  { id: "more", href: "/m/p/66/1", label: "Yana", icon: MoreHorizontal },
];

export function OwnerTabs({ active, badge }: { active: string; badge?: number }) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-20 flex h-[78px] items-start justify-around border-t border-[#e8edf3] bg-white pt-2">
      {tabs.map((tab) => {
        const on = tab.id === active;
        const Icon = tab.icon;
        return (
          <Link key={tab.id} href={tab.href} className={cn("relative flex w-16 flex-col items-center gap-1 text-[10px] font-medium", on ? "text-primary" : "text-slate-400")}>
            <Icon className="size-[22px]" strokeWidth={on ? 2.25 : 1.75} />
            {tab.label}
            {tab.id === "orders" && badge ? (
              <span className="absolute -right-0.5 top-0 grid size-4 place-items-center rounded-full bg-red-500 text-[9px] font-bold text-white">{badge}</span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
