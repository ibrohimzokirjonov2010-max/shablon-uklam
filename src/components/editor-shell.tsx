"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  Check,
  ChevronDown,
  CreditCard,
  Eye,
  HelpCircle,
  Megaphone,
  Mic,
  Monitor,
  Paintbrush,
  Plus,
  Redo2,
  Rows3,
  Settings,
  ShoppingCart,
  Smartphone,
  Tablet,
  Undo2,
  Users,
} from "lucide-react";
import { LogoMark } from "./logo";
import { OrderSync } from "@/lib/online";
import { useWords } from "@/lib/own";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

export type EditorDevice = "desktop" | "tablet" | "mobile";

const devices: { id: EditorDevice; icon: typeof Monitor; label: string }[] = [
  { id: "desktop", icon: Monitor, label: "Kompyuter" },
  { id: "tablet", icon: Tablet, label: "Planshet" },
  { id: "mobile", icon: Smartphone, label: "Telefon" },
];

function DeviceSwitch({ value, onChange, small }: { value?: EditorDevice; onChange?: (next: EditorDevice) => void; small?: boolean }) {
  const [own, setOwn] = useState<EditorDevice>("desktop");
  const current = value ?? own;
  return (
    <div className="hidden items-center rounded-[11px] border border-line/70 bg-white shadow-[0_2px_8px_rgba(20,50,120,.05)] lg:flex">
      {devices.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-pressed={current === item.id}
            onClick={() => (onChange ?? setOwn)(item.id)}
            className={cn("grid place-items-center rounded-[10px]", small ? "h-9 w-[46px]" : "h-[39px] w-[56px]", current === item.id ? "bg-[#d7e6ff] text-primary" : "text-ink/80 hover:text-primary")}
          >
            <Icon className={small ? "size-[19px]" : "size-[21px]"} strokeWidth={1.8} />
          </button>
        );
      })}
    </div>
  );
}

const outline = "items-center gap-2 whitespace-nowrap rounded-[10px] border border-line bg-white font-medium text-ink shadow-[0_2px_8px_rgba(20,50,120,.05)] hover:border-primary/40";

/** Name of the site being edited, as its owner wrote it. */
function SiteName() {
  const { sections } = useApp();
  return <span className="inline-block max-w-[180px] truncate align-bottom">{String(sections.find((section) => section.id === "header")?.data.logoText || "ModaUZ")}</span>;
}

export function EditorTop({
  variant = "v2",
  help,
  device,
  onDevice,
  onUndo,
  onRedo,
  onSave,
}: {
  variant?: "v2" | "classic";
  help?: boolean;
  device?: EditorDevice;
  onDevice?: (next: EditorDevice) => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onSave?: () => void;
}) {
  const v2 = variant === "v2";
  const { own, sites, activeSiteId } = useApp();
  const letter = own ? (sites.find((item) => item.id === activeSiteId)?.name.trim()[0] ?? "S").toUpperCase() : "A";
  const draft = sites.find((item) => item.id === activeSiteId)?.status === "draft";
  const history = (
    <div className={cn("hidden items-center rounded-[11px] border border-line/70 bg-white shadow-[0_2px_8px_rgba(20,50,120,.05)] md:flex", v2 ? "h-9" : "h-[39px]")}>
      <button type="button" onClick={onUndo} className={cn("grid h-full place-items-center text-ink/85 hover:text-primary", v2 ? "w-[42px]" : "w-[50px]")} aria-label="Bekor qilish"><Undo2 className="size-5" strokeWidth={1.8} /></button>
      <button type="button" onClick={onRedo} className={cn("grid h-full place-items-center text-ink/85 hover:text-primary", v2 ? "w-[42px]" : "w-[50px]")} aria-label="Qaytarish"><Redo2 className="size-5" strokeWidth={1.8} /></button>
    </div>
  );
  const pill = (
    <span className={cn("hidden items-center gap-1.5 whitespace-nowrap rounded-lg font-medium sm:inline-flex", draft ? "bg-[#fff1d6] text-[#8a5200]" : "bg-[#d9f5e2] text-[#067a3c]", v2 ? "h-[25px] px-2.5 text-[12.5px]" : "h-[27px] px-2.5 text-[13px]")}>
      {draft ? "Qoralama" : <><Check className="size-3.5" strokeWidth={2.4} /> Chop etilgan</>}
    </span>
  );

  if (v2) {
    return (
      <header className="relative z-20 flex h-[52px] shrink-0 items-center bg-white/80 pl-3 pr-3 shadow-[0_2px_12px_rgba(20,50,120,.05)] sm:pl-4">
        <Link href="/kabinet" aria-label="Kabinet" className="flex items-center gap-2.5">
          <LogoMark size={31} />
          <span className="hidden text-[20px] font-bold leading-none tracking-[-0.045em] text-ink sm:inline">Sayt Studio</span>
        </Link>
        <span className="mx-4 hidden h-5 w-px bg-ink/60 sm:block" />
        <Link href="/kabinet" className="ml-2 text-[#8fb2ea] hover:text-primary sm:ml-0" aria-label="Orqaga"><ArrowLeft className="size-4" /></Link>
        <Link href="/studio" className="mx-3 text-[15px] font-semibold tracking-[-0.03em] text-ink"><SiteName /></Link>
        {pill}
        <div className="ml-auto flex items-center gap-2.5 xl:gap-[26px]">
          <DeviceSwitch value={device} onChange={onDevice} small />
          {history}
          <div className="flex items-center gap-2 xl:gap-4">
            <Link href="/studio/korish" className={cn("hidden h-9 px-3.5 text-[13px] tracking-[-0.02em] md:inline-flex", outline)}><Eye className="size-[18px]" strokeWidth={1.8} /> Oldindan ko&apos;rish</Link>
            <Link href="/studio/chop-etish" className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-[10px] bg-primary px-4 text-[13.5px] font-medium tracking-[-0.02em] text-white sm:px-5"><Plus className="size-4" /> Chop etish</Link>
            <button type="button" onClick={onSave} className={cn("hidden h-9 px-4 text-[13.5px] tracking-[-0.02em] lg:inline-flex", outline, "text-primary")}><Rows3 className="size-4" /> Saqlash</button>
            <Link href="/studio/yordam" className={cn("grid size-[38px] place-items-center px-0", outline, "text-primary")} aria-label="Yordam"><HelpCircle className="size-5" strokeWidth={1.8} /></Link>
            <Link href="/studio/akkaunt" aria-label="Akkaunt" className="hidden size-8 place-items-center rounded-full bg-[#d7e6ff] text-[14px] font-semibold text-primary sm:grid">{letter}</Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="relative z-20 flex h-[60px] shrink-0 items-center bg-white/85 shadow-[0_2px_12px_rgba(20,50,120,.04)]">
      <Link href="/kabinet" aria-label="Kabinet" className="flex h-full shrink-0 items-center gap-2.5 pl-3 sm:pl-[21px] lg:w-[199px] lg:border-r lg:border-line/60 lg:bg-white">
        <LogoMark size={32} />
        <span className="hidden text-[21px] font-bold leading-none tracking-[-0.05em] text-ink lg:inline">Sayt Studio</span>
      </Link>
      <Link href="/kabinet" className="ml-4 text-ink hover:text-primary lg:ml-[25px]" aria-label="Orqaga"><ArrowLeft className="size-5" strokeWidth={1.8} /></Link>
      <span className="mx-3 text-[17px] font-light text-[#b9c6de]">/</span>
      <Link href="/studio" className="mr-3 text-[16.5px] font-semibold tracking-[-0.04em] text-ink"><SiteName /></Link>
      {pill}
      <div className="ml-auto flex items-center gap-3 pr-3 xl:gap-5 xl:pr-4">
        <div className="flex items-center gap-3 xl:gap-[30px]">
          <DeviceSwitch value={device} onChange={onDevice} />
          {history}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/studio/korish" className={cn("hidden h-10 px-[18px] text-[14px] tracking-[-0.03em] md:inline-flex", outline)}><Eye className="size-5" strokeWidth={1.8} /> Oldindan ko&apos;rish</Link>
          {onSave ? (
            <button type="button" onClick={onSave} className="inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-[10px] bg-primary px-5 text-[14.5px] font-medium tracking-[-0.02em] text-white"><Plus className="size-[18px]" /> Saqlash</button>
          ) : (
            <Link href="/studio/chop-etish" className="inline-flex h-10 items-center gap-2.5 whitespace-nowrap rounded-[10px] bg-primary px-5 text-[14.5px] font-medium tracking-[-0.02em] text-white"><Plus className="size-[18px]" /> Saqlash</Link>
          )}
          {help ? (
            <Link href="/studio/yordam" className={cn("hidden h-10 px-4 text-[14px] xl:inline-flex", outline, "text-primary")}><HelpCircle className="size-[21px]" strokeWidth={1.8} /> Yordam <ChevronDown className="size-4" /></Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}

const designPaths = ["/studio/ranglar", "/studio/korish"];
const sectionPaths = ["/studio", "/studio/bolim", "/studio/kontent", "/studio/shrift", "/studio/rasmlar"];

const railItems: { href: string; label: string; icon: typeof Paintbrush; badge?: string }[] = [
  { href: "/studio/ranglar", label: "Dizayn", icon: Paintbrush },
  { href: "/studio/kontent", label: "Bo'limlar", icon: Rows3 },
  { href: "/studio/mahsulotlar", label: "Mahsulotlar", icon: Megaphone },
  { href: "/studio/buyurtmalar", label: "Buyurtmalar", icon: ShoppingCart, badge: "4" },
  { href: "/studio/mijozlar", label: "Mijozlar (CRM)", icon: Users },
  { href: "/studio/statistika", label: "Statistika", icon: BarChart3 },
  { href: "/studio/tarif", label: "To'lov va tarif", icon: CreditCard },
  { href: "/studio/sozlamalar", label: "Sozlamalar", icon: Settings },
];

/** Menu of the editor. The list is the same on every screen; `compact` shows only icons until the screen is wide. */
export function ClassicRail({ active: forced, compact }: { active?: string; compact?: boolean } = {}) {
  const pathname = usePathname();
  const { own, orders } = useApp();
  const words = useWords();
  const labelOf = (href: string, text: string) => (!own ? text : href.endsWith("/buyurtmalar") ? words.list : href.endsWith("/mijozlar") ? words.people : href.endsWith("/mahsulotlar") ? words.goods : text);
  const fresh = orders.filter((order) => order.status === "yangi").length;
  const isActive = (href: string) => {
    if (forced) return href === forced;
    if (designPaths.includes(pathname)) return href === "/studio/ranglar";
    if (sectionPaths.includes(pathname)) return href === "/studio/kontent";
    if (pathname.startsWith("/studio/mahsulot")) return href === "/studio/mahsulotlar";
    if (pathname.startsWith("/studio/akkaunt") || pathname.startsWith("/studio/domen")) return href === "/studio/sozlamalar";
    return pathname === href;
  };

  // O'z saytida "Bo'limlar" hamma bo'limni ochadi, namunada dizayndagi bitta bannerni.
  const hrefOf = (href: string) => (own && href === "/studio/kontent" ? "/studio" : href);
  return (
    <aside className={cn("panel-scroll overflow-y-auto hidden w-[64px] shrink-0 flex-col gap-[4px] border-r border-line/60 bg-white px-[10px] pt-[10px] md:flex", compact ? "min-[1800px]:w-[199px] min-[1800px]:px-[13px]" : "lg:w-[199px] lg:px-[13px]")}>
      <OrderSync />
      {railItems.map((item) => {
        const active = isActive(item.href);
        const Icon = item.icon;
        const badge = own && item.badge ? (fresh ? String(fresh) : "") : item.badge;
        return (
          <Link key={item.href} href={hrefOf(item.href)} title={labelOf(item.href, item.label)} className={cn("flex h-10 shrink-0 items-center justify-center gap-[14px] rounded-[10px] text-[14.5px] font-medium tracking-[-0.045em]", compact ? "min-[1800px]:justify-start min-[1800px]:pl-4 min-[1800px]:pr-[7px]" : "lg:justify-start lg:pl-4 lg:pr-[7px]", active ? "bg-[#dfebff] text-primary" : "text-ink hover:bg-slate-50")}>
            <Icon className="size-5 shrink-0" strokeWidth={1.7} />
            <span className={cn("hidden flex-1 truncate", compact ? "min-[1800px]:block" : "lg:block")}>{labelOf(item.href, item.label)}</span>
            {badge ? <span className={cn("hidden size-[21px] place-items-center rounded-full bg-primary text-[11.5px] font-semibold text-white", compact ? "min-[1800px]:grid" : "lg:grid")}>{badge}</span> : null}
          </Link>
        );
      })}
      <Link href="/ovoz" title="Ovoz bilan to'ldirish" className="mt-[10px] flex h-10 shrink-0 items-center justify-center gap-[10px] rounded-[10px] border border-[#bcd0f3] bg-[#f3f7ff] text-[13.5px] font-medium tracking-[-0.045em] text-primary hover:bg-[#e6efff]"><Mic className="size-[19px] shrink-0" strokeWidth={1.8} /><span className={cn("hidden", compact ? "min-[1800px]:block" : "lg:block")}>Ovozli to&apos;ldirish</span></Link>
    </aside>
  );
}


