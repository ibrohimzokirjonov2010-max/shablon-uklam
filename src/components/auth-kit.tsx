"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Brand, W } from "./wizard-ui";
import { screensOf } from "./start-flow";
import { useApp } from "@/lib/data/store";
import { typePhone } from "@/lib/phone";
import { wizardNow } from "@/lib/wizard";
import { cn } from "@/lib/cn";

/** Where the owner goes after signing in: to the panel, or on to the questions not yet answered. */
export function useGoOn() {
  const { own, patchOnboarding, auth } = useApp();
  const router = useRouter();
  return (found: number) => {
    if (own || found) { router.push("/panel"); return; }
    patchOnboarding({ name: "", about: "", social: "", address: "", phone: typePhone(auth.phone) });
    // The name and direction typed on the front page are not asked again.
    const { niche, name: business, created } = wizardNow();
    const list = screensOf(niche);
    router.push(niche && business.trim() && !created ? `/boshlash?savol=${list[list.indexOf("nom") + 1]}` : "/boshlash");
  };
}

export const field = "h-[54px] w-full rounded-[14px] border-[1.5px] bg-white px-4 text-[17px] font-medium outline-none transition placeholder:text-[#86918C] focus:border-[#0B5A3C] focus:shadow-[0_0_0_4px_#EFF4F2]";
export const secondBtn = "inline-flex items-center justify-center gap-3 rounded-[14px] border-[1.5px] border-[#D0D9D5] bg-white font-bold text-[#14201A] transition hover:border-[#ACB8B2] hover:bg-[#FAFCFB] disabled:cursor-not-allowed disabled:opacity-60";

export function GoogleMark({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
export const Spin = () => <LoaderCircle className="size-5 ss-spin motion-reduce:animate-none" aria-hidden />;

/** One card on a computer: the wall of sites on the left, the form on the right. On a phone the wall is on top and the form rises over it as a sheet. */
export function AuthFrame({ side, children }: { side: "site" | "panel"; children: React.ReactNode }) {
  return (
    <div className="brend flex min-h-[calc(100dvh/var(--ui))] flex-col bg-[#0B5A3C] lg:items-center lg:justify-center lg:bg-[#E9F0ED] lg:p-6" style={{ color: W.ink }}>
      <div className="flex w-full flex-1 flex-col lg:grid lg:min-h-[min(760px,calc(100dvh/var(--ui)-48px))] lg:max-w-[1200px] lg:flex-none lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:rounded-[16px] lg:bg-white lg:p-3.5 lg:shadow-[0_40px_90px_rgba(11,90,60,.18)]">
        <Wall side={side} />
        <div className="relative -mt-7 flex flex-1 flex-col rounded-t-[28px] bg-white px-5 pb-3 pt-6 sm:pt-9 lg:mt-0 lg:rounded-none lg:px-8 lg:pb-3 lg:pt-6 xl:px-12">
          <main className="mx-auto w-full max-w-[400px] lg:my-auto">{children}</main>
          <nav aria-label="Pastki" className="mx-auto mt-auto flex w-full max-w-[400px] gap-6 pt-5 text-[15px] font-medium" style={{ color: W.muted }}>
            <Link href="/maxfiylik" className="inline-flex min-h-11 items-center hover:underline">Maxfiylik siyosati</Link>
            <Link href="/yordam" className="inline-flex min-h-11 items-center hover:underline">Yordam</Link>
          </nav>
        </div>
      </div>
    </div>
  );
}

const COLUMNS = [["medium", "burger505", "azizparfums", "fortime"], ["sadaf", "beautystudio", "medium", "alibi"], ["applebox", "sartaroshumar", "denta", "almazsilver"]];
/** Sites made here, of every trade, standing side by side. */
function Wall({ side }: { side: "site" | "panel" }) {
  return (
    <aside className="relative h-[236px] shrink-0 overflow-hidden bg-[#0B5A3C] max-[374px]:h-[196px] sm:h-[320px] lg:h-auto lg:rounded-[8px]">
      <div aria-hidden className="absolute left-1/2 top-1/2 grid w-[660px] -translate-x-1/2 -translate-y-[58%] grid-cols-3 gap-3 sm:w-[960px] lg:w-[1060px] lg:-translate-y-[64%] lg:gap-4">
        {COLUMNS.map((column, at) => (
          <div key={at} className={cn("grid content-start gap-3 lg:gap-4", at === 1 && "-mt-[52px] lg:-mt-[96px]")}>
            {column.map((name, row) => <span key={row} className="relative block aspect-[1.7] overflow-hidden rounded-[10px] bg-[#1D7C50] lg:rounded-[6px]"><Image src={`/design/tpl/${name}.jpg`} alt="" fill sizes="(min-width: 1024px) 345px, 220px" loading="eager" className="object-cover object-top" /></span>)}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,61,41,.1)_0%,rgba(7,61,41,.16)_24%,rgba(7,61,41,.95)_60%,#073D29_100%)] lg:bg-[linear-gradient(to_bottom,rgba(7,61,41,.06)_0%,rgba(7,61,41,.08)_44%,rgba(7,61,41,.95)_68%,#073D29_100%)]" />
      <div className="absolute left-4 top-4 rounded-[16px] bg-white py-[7px] pl-[7px] pr-4 shadow-[0_8px_24px_rgba(24,40,33,.28)] sm:left-7 sm:top-6 lg:left-6 lg:top-6"><Brand small /></div>
      <div className="absolute inset-x-5 bottom-[42px] text-white sm:inset-x-8 sm:bottom-[56px] lg:inset-x-9 lg:bottom-9">
        <p className="dsp max-w-[460px] text-balance text-[23px] font-black leading-[1.08] max-[374px]:text-[20px] sm:text-[34px] lg:text-[36px] xl:text-[42px]">{side === "site" ? "Biznesingizga mos sayt, bugunoq tayyor" : "Saytingiz va buyurtmalar bitta joyda"}</p>
        <p className="mt-3 hidden max-w-[440px] text-balance text-[17px] leading-snug text-white/85 lg:block">{side === "site" ? "Fast-food, klinika, kiyim, atir, soat, elektronika, taqinchoq, uy-ro'zg'or, salon, sartaroshxona, krossovka va kompyuter xona uchun tayyor dizaynlar." : "Buyurtmani ko'ring, narxni o'zgartiring, mijozga javob bering."}</p>
      </div>
    </aside>
  );
}

/** Switches between the two windows; both are pages of their own. */
export function AuthTabs({ register }: { register: boolean }) {
  return (
    <nav aria-label="Kirish yoki ro'yxatdan o'tish" className="mb-7 grid grid-cols-2 rounded-[14px] bg-[#F1F5F3] p-1 max-sm:mb-6">
      {([["/royxatdan-otish", "Ro'yxatdan o'tish", register], ["/kirish", "Kirish", !register]] as const).map(([href, text, on]) => <Link key={href} href={href} replace aria-current={on ? "page" : undefined} className={cn("flex h-[46px] items-center justify-center rounded-[11px] text-[16px] font-bold transition", on ? "bg-white shadow-[0_2px_8px_rgba(11,90,60,.14)]" : "hover:text-[#14201A]")} style={{ color: on ? W.deep : W.muted }}>{text}</Link>)}
    </nav>
  );
}
