import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

/** Drawn status bar of the mock-up phones. A real phone has its own, so `.real-phone` hides it. */
export function StatusBar({ light = false, time = "13:37" }: { light?: boolean; time?: string }) {
  return (
    <div className={cn("fake-bar relative z-40 flex h-[52px] shrink-0 items-center justify-between pl-[42px] pr-[26px] pt-[3px] text-[17px] font-semibold tracking-[-0.03em]", light ? "text-white" : "text-[#05070f]")} aria-hidden>
      <span>{time}</span>
      <span className="absolute left-1/2 top-[11px] h-[34px] w-[121px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-[6px]">
        <svg width="19" height="13" viewBox="0 0 17 12" fill="currentColor">
          <rect x="0" y="7.5" width="3" height="4.5" rx="0.8" />
          <rect x="4.6" y="5" width="3" height="7" rx="0.8" />
          <rect x="9.200" y="2.500" width="3" height="9.500" rx="0.8" />
          <rect x="13.800" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg width="18" height="13" viewBox="0 0 18 13" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round">
          <path d="M1.800 4.700a10.300 10.300 0 0 1 14.400 0M4.600 7.700a6.300 6.300 0 0 1 8.800 0" />
          <path d="M9 11h.01" strokeWidth="3" />
        </svg>
        <span className="relative h-[13px] w-[25px] rounded-[4px] border-[1.300px] border-current/45 p-[1.500px]">
          <span className="block h-full w-full rounded-[2px] bg-current" />
          <span className="absolute -right-[3.500px] top-1/2 h-[4.500px] w-[1.800px] -translate-y-1/2 rounded-r-sm bg-current/50" />
        </span>
      </span>
    </div>
  );
}

export function PhoneFrame({ children, caption, height = 812 }: { children: ReactNode; caption?: ReactNode; height?: number }) {
  return (
    <figure className="flex w-[414px] shrink-0 flex-col items-center">
      <div className="relative rounded-[62px] bg-[linear-gradient(120deg,#9fb0d4,#4c5a7e_12%,#8393ba_50%,#39456a_88%,#a9b8da)] p-[3px] shadow-[0_26px_60px_rgba(35,62,130,0.2)]">
        <span className="absolute -left-[3px] top-[150px] h-[30px] w-[4px] rounded-l bg-[#7e8db3]" />
        <span className="absolute -left-[3px] top-[206px] h-[58px] w-[4px] rounded-l bg-[#7e8db3]" />
        <span className="absolute -left-[3px] top-[278px] h-[58px] w-[4px] rounded-l bg-[#7e8db3]" />
        <span className="absolute -right-[3px] top-[226px] h-[92px] w-[4px] rounded-r bg-[#7e8db3]" />
        <div className="rounded-[59px] bg-[#05070c] p-[9px]">
          <div className="relative w-[390px] overflow-hidden rounded-[50px] bg-white" style={{ height }}>{children}</div>
        </div>
      </div>
      {caption ? <figcaption className="mt-[15px] w-full text-center text-[21.500px] font-semibold tracking-[-0.025em] text-[#0b1233]">{caption}</figcaption> : null}
    </figure>
  );
}

export function DesignBoard({ children, gap = 30, zoom = 1.1, top = 18 }: { children: ReactNode; gap?: number; zoom?: number; top?: number }) {
  return (
    <div className="no-ui-zoom flex min-h-screen items-start justify-center overflow-x-auto bg-[linear-gradient(180deg,#f3f7fe,#e9f0fc)]">
      <div className="phone-board flex items-start" style={{ gap, paddingTop: top, "--board": zoom } as CSSProperties}>{children}</div>
    </div>
  );
}

export function FullPhone({ children }: { children: ReactNode }) {
  return <div className="no-ui-zoom real-phone relative mx-auto h-dvh w-full max-w-[430px] overflow-hidden bg-white">{children}</div>;
}
