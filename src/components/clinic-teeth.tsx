"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { LOWER, TOOTH_MARKS, UPPER, type ToothMark } from "@/lib/clinic";

const colorOf = (mark?: ToothMark) => TOOTH_MARKS.find(([key]) => key === mark)?.[2];

/** One tooth drawn from the side: wide molars at the back, narrow incisors at the front. */
function ToothShape({ number, mark, upper }: { number: number; mark?: ToothMark; upper: boolean }) {
  const kind = number % 10;
  const width = kind >= 6 ? 30 : kind >= 4 ? 24 : kind === 3 ? 22 : 20;
  const roots = kind >= 6 ? 2 : 1;
  const color = colorOf(mark);
  const crown = mark === "krona" ? "#fbd38d" : mark === "plomba" ? "#e3f3fe" : mark === "davolanmoqda" ? "#dbe8ff" : mark === "endo" ? "#ffe3e6" : "#ffffff";
  const stroke = mark && mark !== "yoq" ? color : "#c9cfdc";
  const half = width / 2;
  // Crown on the chewing side, roots towards the jaw.
  const crownPath = `M2 ${18} C2 8 6 2 ${half} 2 C${width - 6} 2 ${width - 2} 8 ${width - 2} 18 C${width - 2} 24 ${width - 4} 28 ${half} 28 C4 28 2 24 2 18Z`;
  const rootPaths = roots === 2
    ? [`M5 24 C5 34 6 42 8.5 48 C10 50 12 48 12 44 L13 28`, `M${width - 5} 24 C${width - 5} 34 ${width - 6} 42 ${width - 8.5} 48 C${width - 10} 50 ${width - 12} 48 ${width - 12} 44 L${width - 13} 28`]
    : [`M5 24 C6 36 ${half - 3} 48 ${half} 50 C${half + 3} 48 ${width - 6} 36 ${width - 5} 24`];
  return (
    <svg viewBox={`0 0 ${width} 52`} width={width} height={52} className={cn("block overflow-visible", upper && "rotate-180")} aria-hidden>
      {mark === "yoq" ? <path d={crownPath} fill="none" stroke="#c9cfdc" strokeDasharray="3 3" strokeWidth={1.4} /> : mark === "implant" ? (
        <g>
          <path d={crownPath} fill="#f3f4f7" stroke="#9aa1b5" strokeWidth={1.4} />
          <rect x={half - 3.5} y={28} width={7} height={20} rx={2} fill="#8b93a7" />
          {[31, 35, 39, 43].map((y) => <path key={y} d={`M${half - 5} ${y} L${half + 5} ${y + 2}`} stroke="#5b6478" strokeWidth={1.3} />)}
        </g>
      ) : (
        <g>
          {rootPaths.map((path) => <path key={path} d={path} fill="#fbfcfe" stroke={stroke} strokeWidth={1.4} />)}
          {mark === "endo" ? rootPaths.map((path) => <path key={`e${path}`} d={path} fill="none" stroke="#ef3b4d" strokeWidth={2.4} opacity={0.75} />) : null}
          <path d={crownPath} fill={crown} stroke={stroke} strokeWidth={1.4} />
          {mark === "plomba" ? <ellipse cx={half} cy={14} rx={half / 2.4} ry={4} fill="#7cc4f5" /> : null}
        </g>
      )}
    </svg>
  );
}

/**
 * The FDI chart: 16 upper and 16 lower teeth. A press on a tooth lets the doctor mark it;
 * the marks are kept with the patient's card.
 */
export function TeethChart({ teeth, set, compact }: { teeth: Record<string, ToothMark>; set?: (number: number, mark: ToothMark | null) => void; compact?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const row = (list: number[], upper: boolean) => (
    <div className={cn("flex justify-center", compact ? "gap-[1px]" : "gap-[3px]")}>
      {list.map((number) => (
        <span key={number} className="relative flex flex-col items-center">
          {upper ? <span className="mb-[2px] text-[10.5px] font-medium text-[#8a91a8]">{number}</span> : null}
          <button type="button" disabled={!set} aria-label={`${number}-tish${teeth[number] ? `: ${TOOTH_MARKS.find(([key]) => key === teeth[number])?.[1]}` : ""}`} onClick={() => setOpen(open === number ? null : number)} className={cn("rounded-[8px] px-[1px] transition-colors enabled:hover:bg-[#eef4ff]", open === number && "bg-[#e3eeff]")}>
            <ToothShape number={number} mark={teeth[number]} upper={upper} />
          </button>
          {!upper ? <span className="mt-[2px] text-[10.5px] font-medium text-[#8a91a8]">{number}</span> : null}
          {open === number && set ? (
            <>
              <span className="fixed inset-0 z-30" onClick={() => setOpen(null)} />
              <span className={cn("absolute z-40 w-[190px] rounded-[13px] border border-[#e9edf5] bg-white p-1.5 shadow-[0_14px_36px_rgba(10,30,80,.16)]", upper ? "top-[72px]" : "bottom-[72px]", number % 10 >= 5 && (number < 30 ? number < 20 : number > 40) ? "left-0" : "right-0")}>
                <b className="block px-2.5 py-1.5 text-[13px] text-[#4a5272]">{number}-tish</b>
                {TOOTH_MARKS.map(([key, text, color]) => <button key={key} type="button" onClick={() => { set(number, key); setOpen(null); }} className={cn("flex h-[38px] w-full items-center gap-2.5 rounded-[9px] px-2.5 text-left text-[14px] hover:bg-[#f2f5fb]", teeth[number] === key && "bg-[#eef4ff] font-semibold")}><span className="size-[12px] rounded-full" style={{ background: color }} />{text}</button>)}
                {teeth[number] ? <button type="button" onClick={() => { set(number, null); setOpen(null); }} className="flex h-[38px] w-full items-center rounded-[9px] px-2.5 text-left text-[14px] text-[#d61f3a] hover:bg-[#fff3f5]">Belgini olib tashlash</button> : null}
              </span>
            </>
          ) : null}
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-x-auto pb-1 [scrollbar-width:thin]">
      <div className="mx-auto w-max space-y-[6px]">
        {row(UPPER, true)}
        {row(LOWER, false)}
      </div>
    </div>
  );
}

export function TeethLegend({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-x-[18px] gap-y-[6px] text-[13.5px] text-[#2c3350]", className)}>
      {TOOTH_MARKS.filter(([key]) => key !== "yoq").map(([key, text, color]) => <span key={key} className="flex items-center gap-[7px]"><span className="size-[12px] rounded-full" style={{ background: color }} />{text}</span>)}
    </div>
  );
}
