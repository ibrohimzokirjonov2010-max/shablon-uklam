"use client";

import { useAtir, useClinic, useFood, useKlub, useSalon, useShopPanel } from "@/lib/family";
import { createContext, Suspense, useContext, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Boxes, ChevronDown, CircleHelp, Home, Layers, Settings, ShoppingCart, Users, Plug, Link2 } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";
import { NotesSync } from "./notes-sync";
import { OrderSync } from "@/lib/online";
import { useWords } from "@/lib/own";
import { useApp } from "@/lib/data/store";
import { later } from "./parts";
import { warm } from "./warm";

const FoodShell = later("food-admin", "FoodShell");
const ChangedBar = later("food-kit", "ChangedBar");
const OwnerSync = later("owner-sync", "OwnerSync");
const SalonShell = later("salon-admin", "SalonShell");
const ClinicShell = later("clinic-kit", "ClinicShell");
const VisitForm = later("clinic-visits", "VisitForm");
const AtirShell = later("atir-kit", "AtirShell");
const KlubShell = later("klub-panel", "KlubShell");
const ShopShell = later("shop-shell", "ShopShell");

const items = [
  { href: "/kabinet", label: "Saytlarim", icon: Home },
  { href: "/kabinet/buyurtmalar", label: "Buyurtmalar", icon: ShoppingCart, badge: "12" },
  { href: "/kabinet/mahsulotlar", label: "Mahsulotlar", icon: Boxes },
  { href: "/kabinet/mijozlar", label: "Mijozlar", icon: Users },
  { href: "/kabinet/analitika", label: "Analitika", icon: BarChart3 },
  { href: "/kabinet/tarif", label: "Tarif", icon: Layers },
  { href: "/kabinet/connector", label: "Connector", icon: Plug },
  { href: "/kabinet/domen", label: "Domen", icon: Link2 },
  { href: "/kabinet/sozlamalar", label: "Sozlamalar", icon: Settings },
  { href: "/kabinet/yordam", label: "Yordam", icon: CircleHelp },
];

/** True for screens opened from the cabinet menu: they keep that menu and drop the editor's own frame. */
const InCabinet = createContext(false);
export const useInCabinet = () => useContext(InCabinet);

function NoSite() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <h1 className="text-[28px] font-extrabold text-ink">Avval sayt yarating</h1>
        <p className="mx-auto mt-2 max-w-[420px] text-[17px] leading-relaxed text-muted">Buyurtmalar, mijozlar va statistika saytingiz ochilgandan keyin shu yerda ko&apos;rinadi.</p>
        <Link href="/boshlash" className="mt-6 inline-flex h-[50px] items-center rounded-[13px] bg-primary px-7 text-[17px] font-semibold text-white">Yangi sayt</Link>
      </div>
    </div>
  );
}

/** Sidebar of the whole cabinet. It lives in the layout, so only the content on the right changes. */
export function CabinetShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const words = useWords();
  const label = (href: string, text: string) => (href.endsWith("/buyurtmalar") ? words.list : href.endsWith("/mahsulotlar") ? words.goods : href.endsWith("/mijozlar") ? words.people : text);
  const { account, own, orders } = useApp();
  const fresh = orders.filter((order) => order.status === "yangi").length;
  const food = useFood();
  const salon = useSalon();
  const clinic = useClinic();
  const atir = useAtir();
  const shop = useShopPanel();
  const klub = useKlub();
  const { sites, activeSiteId } = useApp();
  const niche = own ? sites.find((site) => site.id === activeSiteId)?.niche : undefined;
  useEffect(() => { if (niche) warm(niche); }, [niche]);
  if (atir) return <><OrderSync /><Suspense><OwnerSync /></Suspense><NotesSync /><AtirShell foot={<Suspense><ChangedBar /></Suspense>}><InCabinet value={true}><Suspense>{children}</Suspense></InCabinet></AtirShell></>;
  if (food) return <><OrderSync /><Suspense><OwnerSync /></Suspense><NotesSync /><FoodShell foot={<Suspense><ChangedBar /></Suspense>}><InCabinet value={true}><Suspense>{children}</Suspense></InCabinet></FoodShell></>;
  if (clinic) return <><OrderSync /><Suspense><OwnerSync /></Suspense><NotesSync /><ClinicShell foot={<Suspense><ChangedBar /></Suspense>} form={(start, close) => <Suspense><VisitForm start={start} close={close} /></Suspense>}><InCabinet value={true}><Suspense>{children}</Suspense></InCabinet></ClinicShell></>;
  if (salon) return <><OrderSync /><Suspense><OwnerSync /></Suspense><NotesSync /><SalonShell foot={<Suspense><ChangedBar /></Suspense>}><InCabinet value={true}><Suspense>{children}</Suspense></InCabinet></SalonShell></>;
  if (klub) return <><Suspense><OwnerSync /></Suspense><NotesSync /><Suspense><KlubShell foot={<Suspense><ChangedBar /></Suspense>}><InCabinet value={true}><Suspense>{children}</Suspense></InCabinet></KlubShell></Suspense></>;
  if (shop) return <><OrderSync /><Suspense><OwnerSync /></Suspense><NotesSync /><ShopShell foot={<Suspense><ChangedBar /></Suspense>}><InCabinet value={true}><Suspense>{children}</Suspense></InCabinet></ShopShell></>;
  return (
    <div className="flex min-h-screen max-md:flex-col">
      <aside className={cn("cabinet-side sticky top-0 z-20 flex shrink-0 border-line bg-white/90 max-md:items-center max-md:gap-2 max-md:overflow-x-auto max-md:border-b max-md:px-3 max-md:py-2 md:h-[calc(100vh/var(--base-ui))] md:w-[240px] md:flex-col md:border-r md:px-3 md:pb-4 md:pt-[22px]")}>
        <Link href="/" className="shrink-0 px-2.5 md:pb-9">
          <Logo size={37} className="max-md:[&>span]:hidden md:[&>span]:text-[23px]" />
        </Link>
        <nav className="flex gap-1 md:block md:space-y-1.5">
          {items.map((item) => {
            const active = item.href === "/kabinet" ? !items.some((other) => other.href !== "/kabinet" && pathname.startsWith(other.href)) : pathname.startsWith(item.href);
            const Icon = item.icon;
            const badge = own && item.badge && fresh ? String(fresh) : "";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-[46px] shrink-0 items-center gap-4 rounded-xl px-4 text-[17px] font-medium",
                  active ? "bg-[#dfeaff] text-primary" : "text-body hover:bg-slate-50",
                )}
              >
                <Icon className="size-[23px]" strokeWidth={1.8} />
                <span className="flex-1 max-md:hidden">{label(item.href, item.label)}</span>
                {badge ? <span className="rounded-full bg-[#dfeaff] px-2 py-0.5 text-[14px] font-semibold text-primary max-md:hidden">{badge}</span> : null}
              </Link>
            );
          })}
        </nav>
        <Link href="/kabinet/sozlamalar" className="mt-auto flex items-center gap-3 border-t border-line px-2 pt-4 max-md:hidden">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#cfe0fd] text-[16px] font-bold text-[#0a2a8a]">{own ? account.name.trim().slice(0, 1).toUpperCase() || "S" : "M"}</span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[15px] font-semibold text-ink">{own ? account.name.trim() || "Mening hisobim" : "Mehmon"}</div>
            <div className="text-[13.5px] text-muted">{own ? "Sinov, bepul" : "Hali sayt yo'q"}</div>
          </div>
          <ChevronDown className="size-4 text-ink" />
        </Link>
      </aside>
      <OrderSync /><Suspense><OwnerSync /></Suspense><NotesSync />
      <div className={"min-w-0 flex-1"}><InCabinet value={true}>{own || pathname === "/kabinet" || pathname === "/kabinet/yordam" ? children : <NoSite />}</InCabinet>{own ? <ChangedBar /> : null}</div>
    </div>
  );
}
