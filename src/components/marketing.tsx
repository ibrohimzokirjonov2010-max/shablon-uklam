"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Send, X } from "lucide-react";
import { Brand } from "./wizard-ui";
import { cn } from "@/lib/cn";
import { TEAM } from "@/lib/contact";

const links = [
  { href: "/#qanday", label: "Qanday ishlaydi" },
  { href: "/shablonlar", label: "Shablonlar" },
  { href: "/tariflar", label: "Tariflar" },
  { href: "/yordam", label: "Yordam" },
];

/** A real person to ask: two plain links, the same on every public page. */
export function TeamContact({ dark, className }: { dark?: boolean; className?: string }) {
  const link = cn("inline-flex min-h-[54px] items-center gap-3 rounded-[8px] px-5 text-[18px] font-extrabold tracking-[-0.02em]", dark ? "bg-white/12 text-white hover:bg-white/20" : "border-2 border-[#CDDED6] bg-white text-[#14201A] hover:border-[#0B5A3C]");
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={TEAM.tel} className={link}><Phone className="size-5 shrink-0" /><span className="whitespace-nowrap tabular-nums">{TEAM.phone}</span></a>
      <a href={TEAM.telegramUrl} target="_blank" rel="noreferrer" aria-label={`Telegram: ${TEAM.telegram}`} className={link}><Send className="size-5 shrink-0" />{TEAM.telegram}</a>
    </div>
  );
}

export function MarketingHeader() {
  const pathname = usePathname();
  const [opened, setOpened] = useState("");
  const open = opened === pathname;
  return (
    <header className="sticky top-0 z-40 border-b border-[#E7EFEB] bg-white">
      <div className="mx-auto flex h-[66px] max-w-[1240px] items-center justify-between gap-3 max-[340px]:gap-1 max-[340px]:px-4 px-5 sm:px-8">
        <Brand small />
        <nav aria-label="Asosiy" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={cn("flex h-11 items-center rounded-[8px] px-4 text-[16px] font-bold hover:bg-[#F3F8F6]", pathname === link.href ? "bg-[#F3F8F6] text-[#084830]" : "text-[#14201A]")}>{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2 max-[340px]:gap-1">
          <Link href="/kirish" className="hidden h-11 items-center rounded-[8px] px-4 text-[16px] font-bold text-[#14201A] hover:bg-[#F3F8F6] sm:flex">Kirish</Link>
          <Link href="/royxatdan-otish" className="flex h-11 items-center whitespace-nowrap rounded-[8px] bg-[#0B5A3C] px-5 text-[16px] max-[374px]:px-4 max-[340px]:px-3 max-[340px]:text-[14.5px] font-bold text-white hover:bg-[#084830]">Boshlash</Link>
          <button type="button" aria-label={open ? "Menyuni yopish" : "Menyu"} aria-expanded={open} onClick={() => setOpened(open ? "" : pathname)} className="-mr-2 grid size-11 place-items-center rounded-[8px] text-[#14201A] lg:hidden">{open ? <X className="size-6" /> : <Menu className="size-6" />}</button>
        </div>
      </div>
      {open ? (
        <nav aria-label="Telefon menyusi" className="absolute inset-x-0 top-full border-b border-[#E7EFEB] bg-white px-5 pb-5 shadow-[0_24px_40px_rgba(24,101,65,.14)] sm:px-8 lg:hidden">
          {[...links, { href: "/kirish", label: "Kirish" }].map((link) => <Link key={link.href} href={link.href} onClick={() => setOpened("")} className="flex min-h-[56px] items-center border-b border-[#EFF4F2] text-[19px] font-bold text-[#14201A]">{link.label}</Link>)}
          <TeamContact className="mt-5" />
        </nav>
      ) : null}
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="bg-[#14201A] text-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="[&_a]:!text-white"><Brand small /><p className="mt-3 text-[16px] text-white/80">Kichik bizneslar uchun sayt va boshqaruv paneli.</p><TeamContact dark className="mt-5" /></div>
        <nav aria-label="Pastki" className="flex flex-wrap gap-x-7">
          {links.map((link) => <Link key={link.href} href={link.href} className="flex min-h-11 items-center text-[16px] font-semibold text-white/90 hover:text-white hover:underline">{link.label}</Link>)}
          <Link href="/ilova" className="flex min-h-11 items-center text-[16px] font-semibold text-white/90 hover:text-white hover:underline">Ilova</Link>
          <Link href="/maxfiylik" className="flex min-h-11 items-center text-[16px] font-semibold text-white/90 hover:text-white hover:underline">Maxfiylik</Link>
        </nav>
      </div>
    </footer>
  );
}

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mk brend flex bg-white min-h-screen flex-col">
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
