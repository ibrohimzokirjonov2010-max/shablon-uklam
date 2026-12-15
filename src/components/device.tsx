import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={cn("flex h-11 items-end justify-between px-5 pb-1 text-[12px] font-semibold", light ? "text-white" : "text-ink")}>
      <span>13:37</span>
      <span className="absolute left-1/2 top-2 h-[22px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1 text-[10px]">
        <span>▮▮▮</span>
        <span>5G</span>
        <span className="inline-block h-2.5 w-5 rounded-[3px] border border-current p-px"><span className="block h-full w-3/4 bg-current" /></span>
      </span>
    </div>
  );
}

export function PhoneFrame({ children, caption }: { children: ReactNode; caption: string }) {
  return (
    <figure className="flex w-[390px] shrink-0 flex-col items-center">
      <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[46px] border-[11px] border-[#111] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.16)]">
        {children}
      </div>
      <figcaption className="mt-3 max-w-[280px] text-center text-[13px] font-medium text-slate-500">{caption}</figcaption>
    </figure>
  );
}

export function DesignBoard({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen items-start justify-center overflow-hidden bg-[#e7eef6] pt-3">
      <div className="flex origin-top items-start gap-5" style={{ zoom: 0.74 }}>{children}</div>
    </div>
  );
}

export function FullPhone({ children }: { children: ReactNode }) {
  return <div className="relative mx-auto h-screen w-full max-w-[430px] overflow-hidden bg-white">{children}</div>;
}
