import { PayIcon } from "./brand";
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
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props} stroke="none">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function GoogleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden {...props}>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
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

/** A way to pay with its own icon and name. */
export function PayMark({ id, className }: { id: string; className?: string }) {
  const key = id.toLowerCase();
  if (key === "humo" || key === "uzcard") return <img src={`/brands/${key}.webp`} alt={id} className={cn("h-[14px] w-auto", className)} />;
  const name = { click: "Click", payme: "Payme", uzum: "Uzum", naqd: "Naqd", karta: "Karta" }[key] ?? id;
  return <span className={cn("inline-flex items-center gap-1.5 text-[13px] font-bold text-ink", className)}><PayIcon id={id} size={20} />{name}</span>;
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
