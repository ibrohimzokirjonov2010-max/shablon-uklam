"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ImageIcon, Search, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { OrderStatus } from "@/lib/data/types";
import type { Level, Point } from "@/lib/shop-panel";

/** The parts every screen of the shop panel is built from: violet on white, large figures, one main button. */

export const card = "rounded-[18px] border border-[#E5DFF4] bg-white shadow-[0_2px_10px_rgba(70,30,150,.045)]";
export const mainBtn = "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[12px] bg-[#6A11E8] font-bold tracking-[-0.01em] text-white transition-colors hover:bg-[#5A0BCB] active:bg-[#4E08B3] disabled:opacity-50";
export const lineBtn = "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[12px] border border-[#B78FF0] bg-white font-bold tracking-[-0.01em] text-[#5A0BCB] transition-colors hover:bg-[#F6F0FF] disabled:opacity-50";
export const softBtn = "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[12px] border border-[#DAD3EC] bg-white font-semibold text-[#15103A] transition-colors hover:bg-[#F8F5FF] disabled:opacity-50";
export const box = "w-full rounded-[12px] border border-[#D3CBE8] bg-white px-4 text-[16px] text-[#15103A] outline-none transition-shadow placeholder:text-[#77709A] focus:border-[#7A2BF0] focus:shadow-[0_0_0_3px_#EADCFF]";
export const muted = "text-[#5B5480]";

const TONES = { violet: "bg-[#EDE2FF] text-[#5A0BCB]", green: "bg-[#DDF6DF] text-[#0B6A1C]", blue: "bg-[#DCE9FF] text-[#0B4CC4]", amber: "bg-[#FFEFCF] text-[#8A4B00]", red: "bg-[#FFE1E3] text-[#B5121F]", gray: "bg-[#ECE9F4] text-[#4B4569]" };
export type Tone = keyof typeof TONES;
export function Pill({ tone = "violet", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex min-h-[28px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[9px] px-2.5 text-[14px] font-bold", TONES[tone], className)}>{children}</span>;
}
export const STATUS_TONE: Record<OrderStatus, Tone> = { yangi: "violet", jarayonda: "green", tayyor: "amber", yolda: "blue", yakunlangan: "green", bekor: "red" };
export const LEVEL: Record<Level, [string, Tone]> = { bor: ["Mavjud", "green"], kam: ["Kam qoldi", "amber"], yoq: ["Tugagan", "red"] };

export function Card({ children, className, ...rest }: React.HTMLAttributes<HTMLElement>) {
  return <section {...rest} className={cn(card, className)}>{children}</section>;
}
export function Head({ title, sub, children, back }: { title: string; sub?: string; children?: ReactNode; back?: string }) {
  return (
    <header className="mb-4 flex min-h-[44px] items-center gap-x-5 gap-y-3 max-md:gap-x-3 md:mb-5 md:flex-wrap">
      <div className="mr-auto flex min-w-0 items-center gap-3">
        {back ? <Link href={back} aria-label="Orqaga" className="-ml-2 grid size-11 shrink-0 place-items-center rounded-[12px] hover:bg-[#EDE2FF]"><ChevronLeft className="size-7" /></Link> : null}
        <div className="min-w-0"><h1 className="text-[26px] font-black leading-[1.1] tracking-[-0.04em] md:text-[32px]">{title}</h1>{sub ? <p className={cn("mt-1 text-[15.5px] leading-snug md:text-[16px]", muted)}>{sub}</p> : null}</div>
      </div>
      {children ? <div className="flex gap-2.5 max-md:shrink-0 max-md:gap-2 max-md:[&>button]:!h-11 max-md:[&>button]:!gap-1.5 max-md:[&>button]:!px-3 max-md:[&>button]:!text-[15px] md:flex-wrap">{children}</div> : null}
    </header>
  );
}
export function Title({ children, side, sub, className }: { children: ReactNode; side?: ReactNode; sub?: string; className?: string }) {
  return <div className={cn("flex items-center justify-between gap-3", className)}><div className="min-w-0"><h2 className="text-[19px] font-extrabold tracking-[-0.03em] md:text-[20px]">{children}</h2>{sub ? <p className={cn("text-[15px] leading-snug", muted)}>{sub}</p> : null}</div>{side}</div>;
}
export function More({ href, children = "Barchasini ko'rish" }: { href: string; children?: ReactNode }) {
  return <Link href={href} className="inline-flex min-h-11 shrink-0 items-center gap-1 text-[15px] font-bold text-[#5A0BCB] hover:underline">{children}<ChevronRight className="size-[18px]" /></Link>;
}
export function Grow({ value, note, className }: { value: number | null; note?: string; className?: string }) {
  if (value === null || !Number.isFinite(value) || Math.round(value) === 0) return null;
  const Icon = value > 0 ? ArrowUpRight : ArrowDownRight;
  return <span className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]", className)}><span className={cn("inline-flex min-h-[25px] items-center gap-1 rounded-[8px] px-2 font-bold tabular-nums", value > 0 ? TONES.green : TONES.red)}><Icon className="size-4" strokeWidth={2.6} />{value > 0 ? "+" : "−"}{Math.abs(Math.round(value))}%</span>{note ? <span className={muted}>{note}</span> : null}</span>;
}
export function Stat({ icon: Icon, tone = "violet", label, value, children, onClick, on }: { icon: LucideIcon; tone?: Tone; label: string; value: ReactNode; children?: ReactNode; onClick?: () => void; on?: boolean }) {
  const long = String(value).length;
  const size = long > 17 ? "text-[14.5px] md:text-[17px]" : long > 15 ? "text-[16px] md:text-[19px] min-[1400px]:text-[18px]" : long > 9 ? "text-[18.5px] max-[359px]:text-[16px] md:text-[22px] min-[1400px]:text-[20px]" : "text-[22px] md:text-[26px]";
  const inner = (
    <>
      <span className={cn("grid size-[36px] place-items-center rounded-[11px] md:size-[46px] md:rounded-[14px] min-[1400px]:row-span-3 min-[1400px]:size-[54px]", TONES[tone])}><Icon className="size-[20px] md:size-[25px] min-[1400px]:size-[27px]" strokeWidth={1.9} /></span>
      <span className={cn("self-center text-[14px] leading-tight md:text-[15px]", muted)}>{label}</span>
      <b className={cn("block whitespace-nowrap font-black tabular-nums tracking-[-0.045em] max-[1399px]:col-span-2 max-[1399px]:mt-2 min-[1400px]:mt-0.5", size)}>{value}</b>
      {children ? <span className="mt-1.5 block max-[1399px]:col-span-2 min-[1400px]:col-start-2">{children}</span> : null}
    </>
  );
  const look = cn(card, "grid min-w-0 grid-cols-[auto_minmax(0,1fr)] content-start gap-x-2.5 p-3 text-left md:gap-x-3.5 md:p-4", on && "!border-[#7A2BF0] !bg-[#F6F0FF]");
  return onClick ? <button type="button" aria-pressed={on} onClick={onClick} className={cn(look, "hover:border-[#B78FF0]")}>{inner}</button> : <div className={look}>{inner}</div>;
}
export const Stats = ({ children, five }: { children: ReactNode; five?: boolean }) => <div className={cn("mb-4 grid grid-cols-2 gap-2.5 md:gap-4", five ? "lg:grid-cols-5" : "lg:grid-cols-4")}>{children}</div>;

/** A tall or square picture is shown whole; a wide one fills the square, so it does not turn into a strip. */
export function Photo({ src, size = 52, className }: { src?: string; size?: number; className?: string }) {
  const [wide, setWide] = useState(false);
  return src ? <img src={src} alt="" loading="lazy" onLoad={(event) => setWide(event.currentTarget.naturalWidth > event.currentTarget.naturalHeight * 1.2)} className={cn("shrink-0 rounded-[11px] bg-[#F1EEF8]", wide ? "object-cover" : "object-contain", className)} style={{ width: size, height: size }} /> : <span className={cn("grid shrink-0 place-items-center rounded-[11px] bg-[#F1EEF8] text-[#8A83A8]", className)} style={{ width: size, height: size }}><ImageIcon className="size-[42%]" strokeWidth={1.7} /></span>;
}
export function Face({ name, size = 44 }: { name: string; size?: number }) {
  return <span aria-hidden className="grid shrink-0 place-items-center rounded-full bg-[#E3D2FF] font-extrabold text-[#4A08A8]" style={{ width: size, height: size, fontSize: size * 0.42 }}>{name.trim().slice(0, 1).toUpperCase() || "?"}</span>;
}
export function Find({ value, set, hint, className }: { value: string; set: (value: string) => void; hint: string; className?: string }) {
  return <label className={cn("relative block min-w-0", className)}><Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-[#3B3463]" /><input type="search" aria-label={hint} placeholder={hint} value={value} onChange={(event) => set(event.target.value)} className={cn(box, "h-12 !bg-[#F3F0FB] !pl-11")} /></label>;
}
export function Pick({ label, value, set, options, icon: Icon, className }: { label: string; value: string; set: (value: string) => void; options: readonly (readonly [string, string])[]; icon?: LucideIcon; className?: string }) {
  return (
    <span className={cn("relative block min-w-0", className)}>
      {Icon ? <Icon className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2" strokeWidth={1.9} /> : null}
      <select aria-label={label} value={value} onChange={(event) => set(event.target.value)} className={cn(box, "h-12 cursor-pointer appearance-none truncate !pr-9 !text-[15.5px] font-semibold", Icon ? "!pl-10" : "!pl-3.5")}>{options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}</select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-[18px] -translate-y-1/2" />
    </span>
  );
}
export const PERIODS = [["7", "Oxirgi 7 kun"], ["30", "Oxirgi 30 kun"], ["90", "Oxirgi 90 kun"]] as const;
export const Period = ({ value, set }: { value: number; set: (value: number) => void }) => <Pick label="Davr" icon={CalendarDays} value={String(value)} set={(next) => set(Number(next))} options={PERIODS} className="min-w-[190px]" />;

export function Tabs<T extends string>({ items, value, set, label }: { items: readonly (readonly [T, string, (number | LucideIcon)?])[]; value: T; set: (value: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto border-b border-[#E5DFF4] px-2 [scrollbar-width:none] md:px-4">
      {items.map(([id, text, extra]) => {
        const Icon = typeof extra === "number" ? null : extra;
        return <button key={id} type="button" role="tab" aria-selected={value === id} onClick={() => set(id)} className={cn("relative inline-flex min-h-[52px] shrink-0 items-center gap-2 px-3 text-[15.5px] font-bold tracking-[-0.01em] md:px-4", value === id ? "text-[#5A0BCB] after:absolute after:inset-x-1 after:bottom-0 after:h-[3px] after:rounded-t after:bg-[#6A11E8]" : "text-[#4B4569] hover:text-[#15103A]")}>{Icon ? <Icon className="size-5" strokeWidth={2} /> : null}{text}{typeof extra === "number" ? <span className="tabular-nums">({extra})</span> : null}</button>;
      })}
    </div>
  );
}
export function Switch({ on, set, label, disabled }: { on: boolean; set: (on: boolean) => void; label: string; disabled?: boolean }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => set(!on)} className="grid h-11 w-[58px] shrink-0 place-items-center disabled:opacity-50"><span className={cn("relative h-[30px] w-[52px] rounded-full transition-colors", on ? "bg-[#13892B]" : "bg-[#ADA5C4]")}><span className={cn("absolute left-[3px] top-[3px] size-6 rounded-full bg-white shadow transition-transform", on && "translate-x-[22px]")} /></span></button>;
}
export function Field({ label, must, note, error, children, className }: { label: string; must?: boolean; note?: string; error?: string; children: ReactNode; className?: string }) {
  return <label className={cn("block", className)}><span className="mb-1.5 block text-[15px] font-bold">{label}{must ? <span className="text-[#C4131F]"> *</span> : null}{note ? <span className={cn("font-medium", muted)}> ({note})</span> : null}</span>{children}{error ? <span role="alert" className="mt-1 block text-[14.5px] font-semibold text-[#B5121F]">{error}</span> : null}</label>;
}
export const digitsOf = (value: string, limit = 10) => Number(value.replace(/\D/g, "").slice(0, limit)) || 0;
export const spaced = (value: number) => (value ? String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : "");
export function Sum({ value, set, unit = "so'm", label, placeholder, className }: { value: number; set: (value: number) => void; unit?: string; label: string; placeholder?: string; className?: string }) {
  return <span className={cn("relative block", className)}><input aria-label={label} inputMode="numeric" placeholder={placeholder ?? "0"} value={spaced(value)} onChange={(event) => set(digitsOf(event.target.value))} className={cn(box, "h-12 !pr-14 font-semibold tabular-nums")} /><span className={cn("pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[15px]", muted)}>{unit}</span></span>;
}
export function Empty({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text?: string; children?: ReactNode }) {
  return <div className="flex flex-col items-center px-6 py-12 text-center"><span className={cn("grid size-16 place-items-center rounded-[20px]", TONES.violet)}><Icon className="size-8" strokeWidth={1.7} /></span><b className="mt-4 text-[19px] font-extrabold tracking-[-0.03em]">{title}</b>{text ? <p className={cn("mt-1 max-w-[420px] text-[16px] leading-snug", muted)}>{text}</p> : null}{children ? <div className="mt-5 flex flex-wrap justify-center gap-2.5">{children}</div> : null}</div>;
}
export function Info({ children, icon: Icon, title }: { children: ReactNode; icon: LucideIcon; title?: string }) {
  return <div className="flex gap-3.5 rounded-[14px] bg-[#F0E7FF] p-4 text-[15.5px] leading-snug"><Icon className="mt-0.5 size-6 shrink-0 text-[#5A0BCB]" strokeWidth={1.9} /><div>{title ? <b className="block font-extrabold text-[#4A08A8]">{title}</b> : null}<span className="text-[#3B3463]">{children}</span></div></div>;
}

export function Pages({ page, set, total, size, word }: { page: number; set: (page: number) => void; total: number; size: number; word: string }) {
  const last = Math.max(1, Math.ceil(total / size));
  const near = [...new Set([1, page - 1, page, page + 1, last])].filter((one) => one >= 1 && one <= last);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-3 md:px-5 md:py-4">
      <span className={cn("text-[15px]", muted)}>Jami: <b className="text-[#15103A]">{total}</b> ta {word}</span>
      {last > 1 ? (
        <nav aria-label="Sahifalar" className="flex items-center gap-1.5">
          <button type="button" aria-label="Oldingi sahifa" disabled={page === 1} onClick={() => set(page - 1)} className={cn(softBtn, "size-11")}><ChevronLeft className="size-5" /></button>
          {near.map((one, index) => <span key={one} className="contents">{index && one - near[index - 1] > 1 ? <span className="px-0.5">...</span> : null}<button type="button" aria-current={one === page ? "page" : undefined} onClick={() => set(one)} className={cn(one === page ? mainBtn : softBtn, "h-11 min-w-11 px-2 tabular-nums")}>{one}</button></span>)}
          <button type="button" aria-label="Keyingi sahifa" disabled={page === last} onClick={() => set(page + 1)} className={cn(softBtn, "size-11")}><ChevronRight className="size-5" /></button>
        </nav>
      ) : null}
    </div>
  );
}

/** From the bottom on a phone, in the middle on a computer. */
export function Sheet({ title, close, children, wide }: { title: string; close: () => void; children: ReactNode; wide?: boolean }) {
  const id = useId();
  const panel = useRef<HTMLElement>(null);
  const shut = useRef(close);
  useEffect(() => { shut.current = close; });
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    if (!panel.current?.contains(document.activeElement)) panel.current?.focus({ preventScroll: true });
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") shut.current(); };
    const flow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = flow; before?.focus?.({ preventScroll: true }); };
  }, []);
  return (
    <div className="gl-dim fixed inset-0 z-[70] flex items-end justify-center bg-[#150B36]/45 md:items-center md:p-6" onClick={close}>
      <section ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={id} onClick={(event) => event.stopPropagation()} className={cn("gl-sheet flex max-h-[calc(92dvh/var(--ui))] w-full flex-col overflow-hidden rounded-t-[26px] bg-white text-[#15103A] outline-none md:rounded-[22px]", wide ? "md:max-w-[720px]" : "md:max-w-[500px]")}>
        <div className="flex items-center justify-between gap-3 border-b border-[#EDE8F7] py-2 pl-5 pr-2.5"><h2 id={id} className="text-[21px] font-extrabold tracking-[-0.03em]">{title}</h2><button type="button" aria-label="Yopish" onClick={close} className="grid size-12 place-items-center rounded-full hover:bg-[#F3F0FB]"><X className="size-6" /></button></div>
        <div className="min-h-0 overflow-y-auto px-5 pb-[calc(20px+env(safe-area-inset-bottom))] pt-4">{children}</div>
      </section>
    </div>
  );
}
export function Ask({ title, text, yes, act, close }: { title: string; text: string; yes: string; act: () => void; close: () => void }) {
  return <Sheet title={title} close={close}><p className="mb-5 text-[16.5px] leading-snug">{text}</p><div className="grid grid-cols-2 gap-2.5"><button type="button" onClick={close} className={cn(softBtn, "h-[52px] text-[16px]")}>Yo&apos;q</button><button type="button" onClick={() => { act(); close(); }} className="h-[52px] rounded-[12px] bg-[#C4131F] text-[16px] font-bold text-white hover:bg-[#A50E19]">{yes}</button></div></Sheet>;
}

/* ------------------------------------------------------------ charts */

const nice = (max: number) => { if (max <= 4) return 4; const power = 10 ** Math.floor(Math.log10(max)); return [1, 2, 4, 5, 8, 10].map((one) => one * power).find((one) => one >= max) ?? max; };
const short = (value: number) => (value >= 1_000_000 ? `${String(Math.round(value / 100_000) / 10).replace(".", ",")} mln` : value >= 10_000 ? `${Math.round(value / 1000)} ming` : String(Math.round(value)));

/** One line over the days; the day under the pointer opens its figures. */
export function Trend({ points, pick, text, height = 250 }: { points: Point[]; pick: (point: Point) => number; text: (point: Point) => [string, string]; height?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const [at, setAt] = useState<number | null>(null);
  const id = useId().replace(/:/g, "");
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const watch = new ResizeObserver(() => setRoom(element.clientWidth));
    watch.observe(element);
    return () => watch.disconnect();
  }, []);
  const values = points.map(pick);
  const top = nice(Math.max(...values, 0));
  const [left, right, bottom, head] = [72, 14, 30, 12];
  const wide = Math.max(1, room - left - right);
  const tall = height - bottom - head;
  const x = (index: number) => left + (points.length > 1 ? (index / (points.length - 1)) * wide : wide / 2);
  const y = (value: number) => head + tall - (value / top) * tall;
  // Tangents are flattened at every peak, so the line never dips below the real figures.
  const slope = values.map((value, index) => { const a = value - (values[index - 1] ?? value); const b = (values[index + 1] ?? value) - value; return a * b <= 0 ? 0 : (2 * a * b) / (a + b); });
  const step = points.length > 1 ? wide / (points.length - 1) : 0;
  const line = values.map((value, index) => (index ? `C${x(index - 1) + step / 3},${y(values[index - 1] + slope[index - 1] / 3)} ${x(index) - step / 3},${y(value - slope[index] / 3)} ${x(index)},${y(value)}` : `M${x(0)},${y(value)}`)).join("");
  const every = Math.max(1, Math.ceil(points.length / Math.max(2, Math.floor(wide / 76))));
  const find = (clientX: number) => { const area = host.current!.getBoundingClientRect(); const px = ((clientX - area.left) / area.width) * room; setAt(Math.max(0, Math.min(points.length - 1, Math.round(((px - left) / wide) * (points.length - 1))))); };
  const shown = at === null ? null : points[at];
  return (
    <div ref={host} tabIndex={0} role="img" aria-label={points.map((point) => text(point).join(", ")).slice(-7).join("; ")} className="relative w-full touch-pan-y select-none rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-[#7A2BF0]" style={{ height }} onPointerMove={(event) => find(event.clientX)} onPointerDown={(event) => find(event.clientX)} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)} onKeyDown={(event) => { const by = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0; if (by) { event.preventDefault(); setAt((old) => Math.max(0, Math.min(points.length - 1, (old ?? points.length) + by))); } }}>
      {room ? (
        <svg width={room} height={height} aria-hidden className="block">
          <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7A2BF0" stopOpacity=".3" /><stop offset="1" stopColor="#7A2BF0" stopOpacity=".03" /></linearGradient></defs>
          {[0, 0.25, 0.5, 0.75, 1].map((part) => <g key={part}><line x1={left} x2={room - right} y1={y(top * part)} y2={y(top * part)} stroke="#E8E2F5" /><text x={left - 10} y={y(top * part) + 5} textAnchor="end" fontSize="13" fill="#5B5480">{short(top * part)}</text></g>)}
          {points.map((point, index) => (index % every === 0 && (index === 0 || points.length - 1 - index >= every / 2 || index === points.length - 1) ? <text key={point.label} x={x(index)} y={height - 8} textAnchor={index === 0 ? "start" : index === points.length - 1 ? "end" : "middle"} fontSize="13" fill="#5B5480">{point.label}</text> : null))}
          <path d={`${line}L${x(points.length - 1)},${y(0)}L${x(0)},${y(0)}Z`} fill={`url(#${id})`} />
          <path d={line} fill="none" stroke="#6A11E8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {points.length <= 10 ? values.map((value, index) => <circle key={index} cx={x(index)} cy={y(value)} r="4.5" fill="#6A11E8" stroke="#fff" strokeWidth="2" />) : null}
          {at !== null ? <g><line x1={x(at)} x2={x(at)} y1={head} y2={y(0)} stroke="#B78FF0" strokeDasharray="4 4" /><circle cx={x(at)} cy={y(values[at])} r="7" fill="#6A11E8" stroke="#fff" strokeWidth="3" /></g> : null}
        </svg>
      ) : null}
      {shown && at !== null ? <div className="pointer-events-none absolute z-10 whitespace-nowrap rounded-[12px] border border-[#E5DFF4] bg-white px-3.5 py-2 text-[14px] shadow-[0_10px_26px_rgba(60,25,140,.18)]" style={{ left: Math.min(Math.max(x(at), 90), room - 90), top: Math.max(0, y(values[at]) - 84), transform: "translateX(-50%)" }}><span className={muted}>{shown.label}</span><b className="block text-[16px] tabular-nums">{text(shown)[0]}</b><span className={muted}>{text(shown)[1]}</span></div> : null}
    </div>
  );
}

export const HUES = ["#6A11E8", "#1F7AF0", "#12A594", "#F28A0F", "#D6336C", "#8B84A6"];
export function Ring({ parts, size = 168, children }: { parts: { value: number; color: string }[]; size?: number; children: ReactNode }) {
  const total = parts.reduce((sum, part) => sum + part.value, 0) || 1;
  const radius = 40;
  const round = 2 * Math.PI * radius;
  const starts = parts.map((_, index) => parts.slice(0, index).reduce((sum, part) => sum + part.value, 0) / total);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden><circle cx="50" cy="50" r={radius} fill="none" stroke="#EEE9F8" strokeWidth="15" />{parts.map((part, index) => part.value > 0 ? <circle key={index} cx="50" cy="50" r={radius} fill="none" stroke={part.color} strokeWidth="15" strokeDasharray={`${Math.max(0, (part.value / total) * round - (parts.length > 1 ? 1 : 0))} ${round}`} strokeDashoffset={-starts[index] * round} /> : null)}</svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
