import type { SVGProps } from "react";
import { Coffee, LayoutGrid, Scissors } from "lucide-react";
import type { NicheId } from "@/lib/data/types";
import { cn } from "@/lib/cn";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Shopping bag with the handle above the body, as drawn in the ModaUZ logo. */
export function BagIcon({ strokeWidth = 1.8, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.500 8h15l1 12a1.800 1.800 0 0 1-1.800 2H5.300a1.800 1.800 0 0 1-1.800-2zM8 11V6a4 4 0 0 1 8 0v5" />
    </svg>
  );
}

export function HangerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <path d="M9.6 6.6a2.4 2.4 0 1 1 3.6 2.1c-.8.45-1.2 1-1.2 1.9v.2" />
      <path d="M12 10.8 3 16.6c-1.3.9-.7 2.9.9 2.9h16.2c1.6 0 2.2-2 .9-2.9z" />
    </svg>
  );
}

export function TeeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <path d="M8.500 3 2.500 6.500 4.800 11l2.200-.9V21h10V10.100l2.200.9 2.300-4.500L15.500 3a3.600 3.600 0 0 1-7 0z" />
    </svg>
  );
}

export function DressIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <path d="M8.500 2.500v3.200L10 9.500 5.500 19.500c2 1.300 4.200 2 6.500 2s4.500-.7 6.500-2L14 9.500l1.500-3.800V2.500M8.500 5.500c2.200 1.300 4.800 1.300 7 0M10 9.500h4" />
    </svg>
  );
}

export function CapIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <path d="M3 15.500V13a8 8 0 0 1 16-.5c2 1 3 2.300 3 4.500-3-2.200-6-2.700-9.500-2.500-3 .2-6.500.5-9.500 1zM11 5.200c1.500 2.300 2 5 1.800 9.200" />
    </svg>
  );
}

export function PerfumeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <rect x="9" y="2.5" width="6" height="3.6" rx="1" />
      <path d="M10.4 6.1v2.2M13.6 6.1v2.2" />
      <rect x="5.5" y="8.3" width="13" height="13.2" rx="3" />
      <path d="M8.8 13.6h.01M12 13.6h.01M15.2 13.6h.01" strokeWidth="2.4" />
    </svg>
  );
}

export function MedicalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <path d="M9.5 3h5a1 1 0 0 1 1 1v4.5H20a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-4.5V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4.5H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h4.5V4a1 1 0 0 1 1-1z" />
    </svg>
  );
}

export function TelegramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M21.6 3.2 2.9 10.5c-1 .4-1 1.8.1 2.1l4.6 1.4 1.8 5.5c.3.9 1.4 1.1 2 .4l2.5-2.7 4.6 3.4c.7.5 1.7.1 1.9-.8l3-15.2c.2-1-.8-1.8-1.8-1.4zM9.6 14.6l-.4 3.4-1.3-4.4 9.6-6.4z" />
    </svg>
  );
}

export function WhatsappIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <path d="M3.2 20.8 4.5 16A8.9 8.9 0 1 1 8 19.4z" />
      <path d="M8.8 8.3c.2 3.4 3 6.5 6.6 6.9l1.1-1.8-2.2-1.2-1 1c-1.2-.5-2.1-1.4-2.6-2.6l1-1-1.1-2.2z" fill="currentColor" strokeWidth="0.6" />
    </svg>
  );
}

export function GoogleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.500-.2-2.300H12v4.300h5.900a5 5 0 0 1-2.200 3.300v2.800h3.500c2.100-1.900 3.300-4.700 3.300-8.100z" />
      <path fill="#34A853" d="M12 23c3 0 5.400-1 7.200-2.600l-3.500-2.800c-1 .7-2.200 1-3.700 1-2.900 0-5.300-1.900-6.200-4.500H2.200v2.800A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.800 14.100a6.600 6.600 0 0 1 0-4.200V7.100H2.200a11 11 0 0 0 0 9.800z" />
      <path fill="#EA4335" d="M12 5.400c1.600 0 3.100.6 4.200 1.600l3.100-3.100A11 11 0 0 0 2.200 7.100l3.600 2.800C6.700 7.300 9.100 5.400 12 5.400z" />
    </svg>
  );
}

export function NicheIcon({ id, className }: { id: NicheId; className?: string }) {
  if (id === "kiyim") return <HangerIcon className={className} />;
  if (id === "atir") return <PerfumeIcon className={className} />;
  if (id === "kafe") return <Coffee className={className} strokeWidth={1.9} />;
  if (id === "klinika") return <MedicalIcon className={className} />;
  if (id === "salon") return <Scissors className={className} strokeWidth={1.9} />;
  return <LayoutGrid className={className} strokeWidth={1.9} />;
}

/** Brush-like underline used under the highlighted words of the headlines. */
export function Brush({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap text-primary">
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-[0.18em] left-0 h-[0.2em] w-full" aria-hidden>
        <path d="M3 10C50 3 130 1 197 5" stroke="#1f7bff" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}

const pay: Record<string, { text: string; className: string }> = {
  payme: { text: "payme", className: "text-[#17b6b3]" },
  uzum: { text: "uzum", className: "text-[#7000ff]" },
  naqd: { text: "Naqd", className: "text-emerald-600" },
  humo: { text: "HUMO", className: "text-[#c2913a]" },
  uzcard: { text: "UZCARD", className: "text-[#0a5fb4]" },
};

/** Wordmark for a payment provider (Click, Payme, Uzum, cash). */
export function PayMark({ id, className }: { id: string; className?: string }) {
  const key = id.toLowerCase();
  if (key === "click") {
    return (
      <span className={cn("inline-flex items-center gap-1 text-[13px] font-bold tracking-tight text-[#0a7cff]", className)}>
        <svg viewBox="0 0 16 16" className="size-[1.05em]" aria-hidden>
          <circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" strokeWidth="3.6" />
        </svg>
        click
      </span>
    );
  }
  const item = pay[key] ?? { text: id, className: "text-ink" };
  return <span className={cn("text-[13px] font-extrabold tracking-tight", item.className, className)}>{item.text}</span>;
}

export function Laptop({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="mx-[9%] rounded-t-[16px] bg-[#0c0f17] p-[2%] pb-[2.4%] shadow-[0_24px_60px_rgba(22,45,106,0.2)]">
        <div className="overflow-hidden rounded-[5px] bg-white">{children}</div>
      </div>
      <div className="relative h-[15px] rounded-b-[14px] rounded-t-[3px] bg-[linear-gradient(180deg,#d9dfea,#aab4c6_55%,#7e899d)]">
        <span className="absolute left-1/2 top-0 h-[6px] w-[16%] -translate-x-1/2 rounded-b-lg bg-[#8b96aa]" />
      </div>
      <div className="mx-auto h-3 w-[92%] rounded-[50%] bg-[#1b2c57]/15 blur-md" />
    </div>
  );
}
