"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Home, Layers, CreditCard, Globe, MessageSquareMore, ShoppingCart, Users, type LucideIcon } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

const NAV: [string, string, LucideIcon][] = [
  ["/admin", "Umumiy", Home],
  ["/admin/foydalanuvchilar", "Egalar", Users],
  ["/admin/saytlar", "Saytlar", Layers],
  ["/admin/buyurtmalar", "Buyurtmalar", ShoppingCart],
  ["/admin/tolovlar", "To'lovlar", CreditCard],
  ["/admin/domenlar", "Domenlar", Globe],
  ["/admin/harakatlar", "Amallar", Activity],
  ["/admin/murojaatlar", "Savollar", MessageSquareMore],
];

/** The team's own panel: a menu on the left on a computer, at the bottom on a phone. */
export function AdminShell({ title, side, children }: { title: string; side?: ReactNode; children: ReactNode }) {
  const path = usePathname();
  return (
    <div className="min-h-dvh bg-[#F6F4FB] text-[16px] text-[#18123F] lg:grid lg:grid-cols-[236px_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col bg-[#1B1238] px-3 py-5 text-white lg:flex">
        <Link href="/admin" className="px-3"><Logo size={30} tone="light" /></Link>
        <nav className="mt-7 grid gap-1">{NAV.map(([href, label, Icon]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={cn("flex h-12 items-center gap-3 rounded-[12px] px-3.5 text-[16px] font-semibold", path === href ? "bg-[#6A11E8]" : "text-white/80 hover:bg-white/10")}><Icon className="size-[21px]" strokeWidth={1.9} />{label}</Link>)}</nav>
      </aside>
      <main className="min-w-0 px-4 pb-28 pt-5 lg:px-8 lg:pb-10 lg:pt-7">
        <header className="mb-5 flex min-h-11 items-center justify-between gap-3"><h1 className="text-[27px] font-extrabold leading-tight tracking-[-0.035em] lg:text-[32px]">{title}</h1>{side}</header>
        {children}
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-[#E3DCF2] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">{NAV.filter(([href]) => href !== "/admin/harakatlar").map(([href, label, Icon]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={cn("flex h-[62px] min-w-0 flex-col items-center justify-center gap-1 text-[11px] font-semibold tracking-[-0.02em]", path === href ? "text-[#6A11E8]" : "text-[#5F5890]")}><Icon className="size-[22px]" strokeWidth={1.9} /><span>{label}</span></Link>)}</nav>
    </div>
  );
}

export const Card = ({ className, children }: { className?: string; children: ReactNode }) => <section className={cn("rounded-[18px] border border-[#E8E2F4] bg-white", className)}>{children}</section>;
const TONES = { blue: "bg-[#E6EEFF] text-[#1D4FC4]", green: "bg-[#E1F6E8] text-[#0B7236]", orange: "bg-[#FFF0DB] text-[#9A5200]", gray: "bg-[#EFEDF5] text-[#544C78]", red: "bg-[#FDE6E8] text-[#AE1626]" };
export const Pill = ({ tone = "gray", children }: { tone?: keyof typeof TONES; children: ReactNode }) => <span className={cn("inline-flex h-7 w-fit shrink-0 items-center whitespace-nowrap rounded-full px-2.5 text-[13.5px] font-semibold", TONES[tone])}>{children}</span>;
