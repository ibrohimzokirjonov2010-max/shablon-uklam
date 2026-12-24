"use client";

import { Children, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/** Long order: the first two goods, the rest opens under the arrow. Children are the rows. */
export function FirstTwo({ children, word, className, button }: { children: ReactNode; word: string; className?: string; button?: string }) {
  const [open, setOpen] = useState(false);
  const rows = Children.toArray(children);
  const rest = rows.length - 2;
  // One more row takes no more room than the button would.
  if (rest < 2) return <div className={className}>{rows}</div>;
  return (
    <div>
      <div className={className}>{rows.slice(0, 2)}</div>
      <div className={cn("grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}><div inert={!open} className="overflow-hidden"><div className={cn(className, "pt-[8px]")}>{rows.slice(2)}</div></div></div>
      <button type="button" data-more aria-expanded={open} onClick={() => setOpen(!open)} className={cn("mt-[8px] flex h-[44px] w-full items-center justify-center gap-2 rounded-[12px] text-[15px] font-semibold transition", button)}>{open ? "Yig'ish" : `Yana ${rest} ta ${word}`}<ChevronDown className={cn("size-5 transition-transform duration-300 motion-reduce:transition-none", open && "rotate-180")} /></button>
    </div>
  );
}
