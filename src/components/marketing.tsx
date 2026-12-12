"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Send } from "lucide-react";
import { Suspense } from "react";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

const links = [
  { href: "/shablonlar", label: "Shablonlar" },
  { href: "/tariflar", label: "Tariflar" },
  { href: "/#qanday", label: "Qanday ishlaydi" },
  { href: "/yordam", label: "Yordam" },
];

export function MarketingHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-6">
        <Link href="/" aria-label="Sayt Studio bosh sahifa">
          <Logo size={34} />
        </Link>
        <nav className="hidden items-center gap-8 text-[15px] font-medium text-body md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 hover:text-ink",
                  active && "text-ink after:absolute after:-bottom-3 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-primary",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/kirish"
            className="hidden h-10 items-center rounded-[10px] border border-line bg-white px-4 text-sm font-medium text-ink hover:bg-slate-50 sm:inline-flex"
          >
            Kirish
          </Link>
          <Link
            href="/boshlash"
            className="inline-flex h-10 items-center rounded-[10px] bg-primary px-4 text-sm font-medium text-white shadow-sm hover:bg-primary-hover"
          >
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
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo size={28} compact />
          <p className="mt-2 max-w-xs text-[13px] text-muted">
            Kichik bizneslar uchun zamonaviy sayt yaratuvchi platforma.
          </p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm text-body">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2 text-muted">
          <span className="grid size-9 place-items-center rounded-full border border-line"><Send className="size-4" /></span>
          <span className="grid size-9 place-items-center rounded-full border border-line text-xs font-semibold">Ig</span>
          <span className="grid size-9 place-items-center rounded-full border border-line text-xs font-semibold">Yt</span>
        </div>
      </div>
    </footer>
  );
}

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <Suspense fallback={<div className="h-[72px] border-b border-line bg-white" />}>
        <MarketingHeader />
      </Suspense>
      {children}
      <MarketingFooter />
    </div>
  );
}
