import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={cn("relative flex h-[46px] items-end justify-between px-6 pb-1.5 text-[15px] font-semibold tracking-tight", light ? "text-white" : "text-ink")}>
      <span className="w-[54px]">13:37</span>
      <span className="absolute left-1/2 top-[9px] h-[28px] w-[104px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-[5px]">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor" aria-hidden>
          <rect x="0" y="7" width="3" height="5" rx="0.6" />
          <rect x="4.5" y="4.5" width="3" height="7.5" rx="0.6" />
          <rect x="9" y="2" width="3" height="10" rx="0.6" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.6" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor" aria-hidden>
          <path d="M7.5 2.6c1.6 0 3 .6 4.1 1.6l1-1.1A6.9 6.9 0 0 0 7.5.6 6.9 6.9 0 0 0 2.4 3.1l1 1.1A5.4 5.4 0 0 1 7.5 2.6Zm0 2.7c.9 0 1.7.3 2.3.9l1-1.1A4.6 4.6 0 0 0 7.5 3.8c-1.2 0-2.2.4-3.1 1.3l1 1.1c.5-.5 1.3-.9 2.1-.9ZM7.5 8.2a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z" />
        </svg>
        <span className="relative h-[11px] w-[22px] rounded-[3px] border border-current p-px">
          <span className="block h-full w-[80%] rounded-[1px] bg-current" />
          <span className="absolute -right-[2px] top-1/2 h-[4px] w-[1.5px] -translate-y-1/2 rounded-r-sm bg-current" />
        </span>
      </span>
    </div>
  );
}

export function PhoneFrame({ children, caption }: { children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className="flex w-[390px] shrink-0 flex-col items-center">
      <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[46px] border-[11px] border-[#111] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.16)]">
        {children}
      </div>
      {caption ? <figcaption className="mt-3 max-w-[320px] text-center text-[13px] font-medium text-slate-500">{caption}</figcaption> : null}
    </figure>
  );
}

export function DesignBoard({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen items-start justify-center overflow-hidden bg-[#e8eef6]">
      <div className="flex origin-top items-start gap-3 pt-1" style={{ zoom: 1.14 }}>{children}</div>
    </div>
  );
}

export function FullPhone({ children }: { children: ReactNode }) {
  return <div className="relative mx-auto h-screen w-full max-w-[430px] overflow-hidden bg-white">{children}</div>;
}
