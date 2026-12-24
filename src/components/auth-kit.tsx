"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle, Package, ShoppingBag, Truck } from "lucide-react";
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

export const field = "h-[54px] w-full rounded-[12px] border-[1.5px] bg-white px-4 text-[17px] font-medium outline-none transition placeholder:text-[#7F789F] focus:border-[#7B2CF0] focus:shadow-[0_0_0_4px_#EFE4FF]";
export const secondBtn = "inline-flex items-center justify-center gap-3 rounded-[12px] border-[1.5px] border-[#CFC6E3] bg-white font-bold text-[#18123F] transition hover:border-[#A99BC9] hover:bg-[#FAF8FE] disabled:cursor-not-allowed disabled:opacity-60";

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

export function AuthFrame({ side, children }: { side: "site" | "panel"; children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100dvh/var(--ui))] grid-cols-[minmax(0,1fr)] bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]" style={{ color: W.ink }}>
      <div className="flex flex-col px-5 py-5 sm:px-10 sm:py-8">
        <Brand />
        <main className="mx-auto w-full max-w-[400px] py-9 sm:my-auto">{children}</main>
        <nav aria-label="Pastki" className="mt-auto flex gap-6 text-[15px] font-medium" style={{ color: W.muted }}>
          <Link href="/maxfiylik" className="inline-flex min-h-11 items-center hover:underline">Maxfiylik siyosati</Link>
          <Link href="/yordam" className="inline-flex min-h-11 items-center hover:underline">Yordam</Link>
        </nav>
      </div>
      <aside className="relative hidden overflow-hidden bg-[#4A12C4] lg:block" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_12%,#8A3BF6_0%,transparent_62%)]" />
        <div className="relative mx-auto flex h-full max-w-[760px] flex-col justify-center px-10 py-12 text-white xl:px-14">{side === "site" ? <SiteSide /> : <PanelSide />}</div>
      </aside>
    </div>
  );
}

const head = "max-w-[600px] text-[36px] font-extrabold leading-[1.12] tracking-[-0.035em] xl:text-[44px]";
/** Registering: the site they are about to get. */
function SiteSide() {
  return (
    <>
      <h2 className={head}>Bugun ochasiz, bugun buyurtma olasiz</h2>
      <div className="relative mt-10 pb-14 pr-8">
        <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_40px_90px_rgba(18,4,60,.45)]">
          <div className="flex h-9 items-center gap-2 bg-[#EFEAF9] px-4">{["#FF6159", "#FFBD2E", "#28C840"].map((color) => <i key={color} className="size-2.5 rounded-full" style={{ background: color }} />)}</div>
          <img src="/design/tpl/azizparfums.jpg" alt="" className="block w-full" />
        </div>
        <div className="absolute bottom-0 right-0 w-[380px] rounded-[16px] bg-white p-4 text-[#18123F] shadow-[0_24px_60px_rgba(18,4,60,.4)]">
          <div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-[#EDE2FF] text-[#5B16D6]"><ShoppingBag className="size-6" /></span><span className="flex-1 leading-tight"><b className="block whitespace-nowrap text-[16.5px] font-bold">Yangi buyurtma</b><span className="whitespace-nowrap text-[14.5px] text-[#5F5890]">Arabians, 20 ml, 2 dona</span></span><b className="whitespace-nowrap text-[16.5px] font-bold tabular-nums">670 000 so&apos;m</b></div>
        </div>
      </div>
    </>
  );
}
const ROWS = [
  { who: "Dilnoza", what: "Bright Crystal, 1 dona", sum: "690 000", state: "Yangi", icon: ShoppingBag, tone: "bg-[#EDE2FF] text-[#5B16D6]" },
  { who: "Sardor", what: "Sauvage, 1 dona", sum: "990 000", state: "Tayyor", icon: Package, tone: "bg-[#FFF0D9] text-[#8A4B00]" },
  { who: "Malika", what: "Toy Boy, 2 dona", sum: "1 680 000", state: "Yo'lda", icon: Truck, tone: "bg-[#E2EEFF] text-[#1D4FA8]" },
  { who: "Jasur", what: "CK One, 1 dona", sum: "550 000", state: "Yetkazildi", icon: Check, tone: "bg-[#DFF5E5] text-[#146C35]" },
];
/** Coming back: the panel that waits for them. */
function PanelSide() {
  return (
    <>
      <h2 className={head}>Buyurtmalaringiz bitta joyda</h2>
      <div className="mt-10 rounded-[16px] bg-white p-6 text-[#18123F] shadow-[0_40px_90px_rgba(18,4,60,.45)]">
        <div className="flex items-center justify-between"><b className="text-[21px] font-extrabold tracking-[-0.02em]">Buyurtmalar</b><span className="text-[15px] font-medium text-[#5F5890]">Namuna</span></div>
        <ul className="mt-3 divide-y divide-[#EEE8F8]">
          {ROWS.map((row) => (
            <li key={row.who} className="flex items-center gap-4 py-4">
              <span className={cn("grid size-11 shrink-0 place-items-center rounded-[12px]", row.tone)}><row.icon className="size-[22px]" /></span>
              <span className="min-w-0 flex-1 leading-snug"><b className="block text-[16.5px] font-bold">{row.who}</b><span className="block truncate text-[15px] text-[#5F5890]">{row.what}</span></span>
              <span className="text-right leading-snug"><b className="block whitespace-nowrap text-[16.5px] font-bold tabular-nums">{row.sum} so&apos;m</b><span className="text-[15px] font-medium text-[#5F5890]">{row.state}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
