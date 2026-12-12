"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CircleHelp,
  CreditCard,
  LayoutGrid,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";
import { Logo } from "./logo";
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
            const active = pathname === item.href || (item.href !== "/kabinet" && pathname.startsWith(item.href));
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
                <Icon className="size-[18px]" />
                <span className="flex-1">{item.label}</span>
                {item.badge ? (
                  <span className="rounded-full bg-primary-soft px-1.5 text-[11px] font-semibold text-primary">{item.badge}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex items-center gap-2 rounded-xl border border-line px-2 py-2">
          <span className="grid size-9 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-ink">
            {account.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
          </span>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-ink">{account.name}</div>
            <div className="text-[11px] text-muted">Biznes tarif</div>
          </div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
