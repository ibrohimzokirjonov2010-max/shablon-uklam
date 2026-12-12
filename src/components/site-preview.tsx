import Image from "next/image";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/cn";

export function MiniStore({
  name,
  title,
  text,
  image,
  dark = false,
  cta = "Xarid qilish",
  nav = ["Bosh sahifa", "Katalog", "Aloqa"],
  className,
}: {
  name: string;
  title: string;
  text: string;
  image: string;
  dark?: boolean;
  cta?: string;
  nav?: string[];
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-white text-left", className)}>
      <div className={cn("flex items-center gap-2 border-b px-3 py-2", dark ? "border-white/10 bg-[#111318] text-white" : "border-line bg-white")}>
        <span className={cn("grid size-5 place-items-center rounded-md text-[10px] font-bold text-white", dark ? "bg-white/15" : "bg-ink")}>
          {name.slice(0, 1)}
        </span>
        <span className="text-[11px] font-semibold">{name}</span>
        <span className={cn("ml-2 hidden gap-2 text-[9px] sm:flex", dark ? "text-white/70" : "text-muted")}>
          {nav.slice(0, 3).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
        <span className="ml-auto flex gap-1.5 opacity-70">
          <Search className="size-3" />
          <ShoppingBag className="size-3" />
        </span>
      </div>
      <div className={cn("grid grid-cols-[1.1fr_0.9fr]", dark ? "bg-[#16181d] text-white" : "bg-white")}>
        <div className="p-3">
          <div className={cn("text-[15px] font-bold leading-tight tracking-tight", dark ? "text-white" : "text-ink")}>{title}</div>
          <p className={cn("mt-1 line-clamp-2 text-[9px] leading-snug", dark ? "text-white/70" : "text-muted")}>{text}</p>
          <span className={cn("mt-2 inline-flex h-6 items-center rounded-full px-2.5 text-[9px] font-medium", dark ? "bg-white text-ink" : "bg-ink text-white")}>
            {cta} →
          </span>
        </div>
        <div className="relative min-h-[92px]">
          <Image src={image} alt="" fill className="object-cover" sizes="180px" />
        </div>
      </div>
    </div>
  );
}

export function ProductCard({
  name,
  price,
  image,
  sale,
}: {
  name: string;
  price: string;
  image: string;
  sale?: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="relative aspect-[4/5] bg-slate-100">
        <Image src={image} alt={name} fill className="object-cover" sizes="180px" />
        {sale ? (
          <span className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">{sale}</span>
        ) : null}
        <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 text-muted">
          <Heart className="size-3.5" />
        </span>
      </div>
      <div className="p-2.5">
        <div className="truncate text-[13px] font-medium text-ink">{name}</div>
        <div className="text-[13px] font-semibold text-ink">{price}</div>
      </div>
    </div>
  );
}
