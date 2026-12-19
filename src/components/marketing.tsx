"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Suspense } from "react";
import { InstagramIcon, YoutubeIcon } from "./brand-icons";
import { TelegramIcon } from "./icons";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

const links = [
  { href: "/shablonlar", label: "Shablonlar" },
  { href: "/tariflar", label: "Tariflar" },
  { href: "/#qanday", label: "Qanday ishlaydi" },
  { href: "/yordam", label: "Yordam" },
];

const social = [
  { label: "Telegram", icon: TelegramIcon },
  { label: "Instagram", icon: InstagramIcon },
  { label: "YouTube", icon: YoutubeIcon },
];

export function MarketingHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-[#e6edf8] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[50px] max-w-[1200px] items-center justify-between gap-3 px-5 max-sm:h-[60px]">
        <Link href="/" aria-label="Sayt Studio bosh sahifa">
          <Logo size={27} />
        </Link>
        <nav className="hidden items-center gap-9 text-[14px] font-medium text-ink md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 hover:text-primary",
                  active && "after:absolute after:-bottom-[7px] after:-left-2 after:-right-2 after:h-[2.5px] after:rounded-full after:bg-primary",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/kirish"
            className="hidden h-[34px] items-center rounded-[9px] border border-[#cfd9ea] bg-white px-5 text-[14px] font-semibold text-ink hover:bg-slate-50 sm:inline-flex"
          >
            Kirish
          </Link>
          <Link href="/boshlash" className="inline-flex h-[34px] items-center whitespace-nowrap rounded-[9px] bg-primary px-5 text-[14px] font-semibold text-white">
            Bepul boshlash
          </Link>
          <Link href="/m/ommaviy" className="grid size-10 place-items-center rounded-lg text-ink md:hidden" aria-label="Menyu">
            <Menu className="size-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-[#e6edf8] bg-white/60">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-2.5 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo size={23} className="[&>span]:text-[16px]" />
          <p className="mt-0.5 text-[12px] text-muted">Kichik bizneslar uchun zamonaviy sayt yaratuvchi platforma.</p>
        </div>
        <nav className="flex flex-wrap gap-x-14 gap-y-2 text-[13px] font-medium text-ink">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2 text-ink">
          {social.map((item) => (
            <span key={item.label} title={item.label} className="grid size-8 place-items-center rounded-full border border-line bg-white">
              <item.icon className="size-4" />
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<div className="h-[50px] border-b border-line bg-white" />}>
        <MarketingHeader />
      </Suspense>
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
