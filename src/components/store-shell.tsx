"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Bell, ChevronDown, ChevronLeft, CircleHelp, Megaphone, type LucideIcon } from "lucide-react";

/** Store owner cabinet: page header and content; the menu comes from the cabinet layout. */
export function StoreShell({ title, subtitle, icon: Icon = Megaphone, back, children }: { title: string; subtitle?: string; icon?: LucideIcon; back?: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[linear-gradient(180deg,#fbfcff,#f3f7fe)] max-lg:flex-col lg:overflow-hidden store-ui store-fit">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-[86px] shrink-0 items-center gap-[19px] border-b border-[#e3eaf6] pl-[37px] pr-[21px] max-lg:h-auto max-lg:gap-[12px] max-lg:px-[14px] max-lg:py-[12px]">
          {back ? <Link href={back} aria-label="Orqaga"><ChevronLeft className="size-[34px] text-primary" /></Link> : <Icon className="size-[35px] shrink-0 text-primary" strokeWidth={1.9} />}
          <div className="min-w-0 flex-1"><h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.045em] text-ink">{title}</h1>{subtitle ? <p className="text-[17px] tracking-[-0.025em] text-body max-lg:text-[14px]">{subtitle}</p> : null}</div>
          <Link href="/kabinet/buyurtmalar" aria-label="Bildirishnomalar" className="relative grid size-[40px] place-items-center text-ink"><Bell className="size-[29px]" strokeWidth={1.8} /><span className="absolute right-[4px] top-[2px] size-[10px] rounded-full bg-primary" /></Link>
          <Link href="/kabinet/yordam" aria-label="Yordam" className="grid size-[40px] place-items-center text-ink max-lg:hidden"><CircleHelp className="size-[31px]" strokeWidth={1.8} /></Link>
          <Link href="/kabinet/sozlamalar" className="flex items-center gap-[16px] whitespace-nowrap border-[#e3eaf6] text-[17px] font-medium tracking-[-0.025em] text-ink lg:border-l lg:pl-[14px]"><span className="grid size-[43px] place-items-center rounded-full bg-[linear-gradient(160deg,#2a8cff,#0a4fe8)] text-[20px] text-white">D</span><span className="flex items-center gap-[8px] max-lg:hidden">Do&apos;kon egasi<ChevronDown className="size-[19px]" /></span></Link>
        </header>
        <div className="min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
