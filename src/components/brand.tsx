import { Banknote, CreditCard } from "lucide-react";
import { cn } from "@/lib/cn";

/** Official pictures of the services named on the site. They only say what is meant; none of them is redrawn. */
const NAMES = { hamyon: "HamyonAPI", billz: "BILLZ", amocrm: "amoCRM", bitrix24: "Bitrix24", click: "Click", payme: "Payme", uzum: "Uzum" } as const;
export type BrandId = keyof typeof NAMES;
export const isBrand = (id: string): id is BrandId => id in NAMES;

/** App icon of a service. */
export function BrandTile({ id, size = 32, className }: { id: BrandId; size?: number; className?: string }) {
  const round = id === "uzum";
  return <img src={`/brands/${id}.webp`} alt="" width={size} height={size} className={cn("shrink-0", (id === "click" || id === "payme") && "shadow-[0_0_0_1px_rgba(22,14,58,.13)]", className)} style={{ width: size, height: size, borderRadius: round ? "50%" : "27%" }} />;
}

/** Icon of a way to pay: the service's own, or a plain banknote or card. */
export function PayIcon({ id, size = 24 }: { id: string; size?: number }) {
  const key = id.toLowerCase();
  if (isBrand(key)) return <BrandTile id={key} size={size} />;
  const Icon = key === "karta" ? CreditCard : Banknote;
  return <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-[27%] text-white", key === "karta" ? "bg-[#2B3A67]" : "bg-[#15803D]")} style={{ width: size, height: size }}><Icon style={{ width: size * 0.64, height: size * 0.64 }} strokeWidth={2} /></span>;
}

/** HUMO and UZCARD, the cards people pay with. */
export function CardBrands({ height = 18, className }: { height?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      {([["humo", "HUMO", 372], ["uzcard", "UZCARD", 500]] as const).map(([id, name, width]) => (
        <span key={id} className="grid place-items-center rounded-[9px] border border-[#E3E0EE] bg-white" style={{ padding: `${height * 0.42}px ${height * 0.6}px` }}>
          <img src={`/brands/${id}.webp`} alt={name} width={Math.round((width * height) / 96)} height={height} style={{ height, width: (width * height) / 96 }} />
        </span>
      ))}
    </span>
  );
}
