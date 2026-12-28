"use client";

import { LogoMark, Wordmark } from "./logo";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BarChart3, Bell, Boxes, Check, ChevronDown, ChevronRight, CircleHelp, MonitorSmartphone, Crown, Ellipsis, ExternalLink, FolderOpen, Home, LayoutGrid, Palette, Plus, Search, Settings, Shirt, ShoppingCart, Smartphone, Tag, Users, Warehouse, type LucideIcon, Plug, Link2 } from "lucide-react";
import { GlassTabs } from "./glass-tabs";
import { Face, Photo, Sheet, box, card, muted } from "./shop-kit";
import { cn } from "@/lib/cn";
import { usePlanLabel } from "@/lib/pay-on";
import { useApp } from "@/lib/data/store";
import { money } from "@/lib/format";
import { useSite, useWords } from "@/lib/own";
import { cleanPhone } from "@/lib/phone";
import { SampleLayer, setSample, useSample } from "@/lib/sample-mode";
import { levelOf, lowOf, whenText } from "@/lib/shop-panel";

/** Frame of the shop panel: the violet menu, search, bell and the shop's own switch. */

function useMenu(): { href: string; label: string; icon: LucideIcon; count?: number }[] {
  const { orders, style } = useApp();
  const words = useWords();
  const fresh = orders.filter((order) => order.status === "yangi").length;
  return [
    { href: "/kabinet", label: "Bosh sahifa", icon: Home },
    { href: "/kabinet/buyurtmalar", label: words.list, icon: ShoppingCart, count: fresh },
    { href: "/kabinet/mahsulotlar", label: words.goods, icon: Boxes },
    ...(words.stock ? [{ href: "/kabinet/ombor", label: "Ombor", icon: Warehouse }] : []),
    { href: "/kabinet/mijozlar", label: words.people, icon: Users },
    { href: "/kabinet/kategoriyalar", label: "Kategoriyalar", icon: FolderOpen },
    ...(style.design === "kiyim-c6" ? [{ href: "/kabinet/sayt", label: "Obrazlar", icon: Shirt }] : []),
    ...(words.service ? [] : [{ href: "/kabinet/aksiyalar", label: "Aksiyalar", icon: Tag }]),
    { href: "/kabinet/analitika", label: "Statistika", icon: BarChart3 },
    { href: "/kabinet/connector", label: "Connector", icon: Plug },
  { href: "/kabinet/domen", label: "Domen", icon: Link2 },
    { href: "/kabinet/sozlamalar", label: "Sozlamalar", icon: Settings },
  ];
}
const isOn = (href: string, path: string) => (href === "/kabinet" ? path === href : path.startsWith(href));

function useOutside(close: () => void) {
  const area = useRef<HTMLDivElement>(null);
  const shut = useRef(close);
  useEffect(() => { shut.current = close; });
  useEffect(() => {
    const down = (event: PointerEvent) => { if (!area.current?.contains(event.target as Node)) shut.current(); };
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") shut.current(); };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, []);
  return area;
}


/** The open shop, and the way to the owner's other sites. On a phone it stands in the "Yana" sheet and opens in place (`done` closes the sheet). */
function Switcher({ mini, done }: { mini?: boolean; done?: () => void }) {
  const { sites, activeSiteId, openSite, online, slug, sections } = useApp();
  const site = useSite();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const area = useOutside(() => setOpen(false));
  const pick = () => { setOpen(false); done?.(); };
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  const row = "flex min-h-[50px] w-full items-center gap-3 rounded-[12px] px-3 text-left text-[15.5px] font-semibold hover:bg-[#F6F0FF]";
  const face = logo ? <img src={logo} alt="" className="size-11 shrink-0 rounded-[13px] border border-[#EDE8F7] bg-white object-contain" /> : <span className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-[#15103A] text-[19px] font-extrabold text-white">{site.name.slice(0, 1).toUpperCase()}</span>;
  return (
    <div ref={area} className="relative">
      <button type="button" aria-expanded={open} aria-label={`${site.name}: do'konlar`} onClick={() => setOpen(!open)} className={cn(card, "flex w-full items-center gap-3 p-2 text-left hover:border-[#B78FF0]", mini && "md:max-lg:justify-center md:max-lg:border-0 md:max-lg:bg-transparent md:max-lg:p-0 md:max-lg:shadow-none")}>
        {face}
        <span className={cn("min-w-0 flex-1", mini && "md:max-lg:hidden")}><b className="block truncate text-[16px] font-extrabold tracking-[-0.02em]">{site.name}</b><span className={cn("flex items-center gap-1.5 text-[14px]", muted)}><i className={cn("size-2 rounded-full", online ? "bg-[#13892B]" : "bg-[#E08600]")} />{online ? "Internetda" : "Hali chiqmagan"}</span></span>
        <ChevronDown className={cn("mr-1 size-5 shrink-0 transition-transform", open && "rotate-180", mini && "md:max-lg:hidden")} />
      </button>
      {open ? (
        <div className={done ? "border-b border-[#EDE8F7] py-1.5" : cn(card, "absolute left-0 top-[calc(100%+6px)] z-50 w-full min-w-[270px] p-1.5 shadow-[0_18px_44px_rgba(50,20,120,.2)]")}>
          {sites.map((one) => <button key={one.id} type="button" onClick={() => { pick(); if (one.id !== activeSiteId) { openSite(one.id); router.push("/kabinet"); } }} className={row}><Face name={one.name} size={32} /><span className="min-w-0 flex-1 truncate">{one.name}</span>{one.id === activeSiteId ? <Check className="size-5 text-[#5A0BCB]" strokeWidth={3} /> : null}</button>)}
          <div className="my-1.5 h-px bg-[#EDE8F7]" />
          <a href={`/s/${slug}`} target="_blank" rel="noopener" className={row}><ExternalLink className="size-5" /> Saytni ochish</a>
          <Link href="/studio" className={row}><Palette className="size-5" /> Sayt dizaynini o&apos;zgartirish</Link>
          <Link href="/kabinet/saytlar" onClick={pick} className={row}><LayoutGrid className="size-5" /> Barcha saytlarim</Link>
          <Link href="/kabinet/sozlamalar?bolim=hisob" onClick={pick} className={row}><Smartphone className="size-5" /> Boshqa qurilmada ochish</Link>
          <Link href="/boshlash" className={cn(row, "text-[#5A0BCB]")}><Plus className="size-5" /> Yangi sayt</Link>
        </div>
      ) : null}
    </div>
  );
}

function BellBox() {
  const { orders, products } = useApp();
  const words = useWords();
  const [open, setOpen] = useState(false);
  const area = useOutside(() => setOpen(false));
  const fresh = orders.filter((order) => order.status === "yangi");
  const low = words.stock ? products.filter((product) => !product.draft && product.active && levelOf(product.stock, lowOf(product)) !== "bor") : [];
  const count = fresh.length + (low.length ? 1 : 0);
  const row = "flex items-center gap-3 rounded-[12px] px-3 py-2.5 hover:bg-[#F6F0FF]";
  return (
    <div ref={area} className="relative">
      <button type="button" aria-label={count ? `Bildirishnomalar: ${count} ta` : "Bildirishnomalar"} aria-expanded={open} onClick={() => setOpen(!open)} className={cn(card, "relative grid size-[46px] place-items-center hover:border-[#B78FF0]")}><Bell className="size-[23px]" strokeWidth={1.9} />{count ? <i className="absolute right-2.5 top-2.5 size-2.5 rounded-full border-2 border-white bg-[#E0101F]" /> : null}</button>
      {open ? (
        <div className={cn(card, "absolute right-0 top-[calc(100%+8px)] z-50 w-[min(340px,calc(100vw/var(--ui)-32px))] p-1.5 shadow-[0_18px_44px_rgba(50,20,120,.2)] max-md:-right-[58px]")}>
          <b className="block px-3 pb-1 pt-2 text-[17px] font-extrabold">Bildirishnomalar</b>
          {fresh.slice(0, 5).map((order) => <Link key={order.id} href={`/kabinet/buyurtmalar?id=${order.id}`} onClick={() => setOpen(false)} className={row}><Face name={order.customer} size={38} /><span className="min-w-0 flex-1 text-[15px] leading-tight"><b className="block truncate">{order.customer}: yangi {words.one.toLowerCase()}</b><span className={muted}>№{order.number}, {whenText(order.at)}</span></span></Link>)}
          {fresh.length > 5 ? <Link href="/kabinet/buyurtmalar" onClick={() => setOpen(false)} className={cn(row, "text-[15px] font-bold text-[#5A0BCB]")}>Yana {fresh.length - 5} ta yangi</Link> : null}
          {low.length ? <Link href="/kabinet/ombor?holat=kam" onClick={() => setOpen(false)} className={row}><span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[#FFEFCF] text-[#8A4B00]"><Warehouse className="size-5" /></span><span className="text-[15px] leading-tight"><b className="block">{low.length} ta mahsulot kam qoldi yoki tugadi</b><span className={muted}>Omborni to&apos;ldiring</span></span></Link> : null}
          {!count ? <p className={cn("px-3 pb-4 pt-2 text-[15.5px]", muted)}>Hozircha yangilik yo&apos;q. Yangi {words.one.toLowerCase()} kelsa, shu yerda chiqadi.</p> : null}
        </div>
      ) : null}
    </div>
  );
}

/** Looks through orders, goods and customers at once. */
function GlobalFind() {
  const { orders, products, style } = useApp();
  const words = useWords();
  const router = useRouter();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const area = useOutside(() => setOpen(false));
  const found = useMemo(() => {
    const key = text.trim().toLowerCase();
    if (key.length < 2) return null;
    const digits = key.replace(/\D/g, "");
    const has = (...values: string[]) => values.some((value) => value.toLowerCase().includes(key));
    const goods = products.filter((product) => has(product.name, product.sku, product.category)).slice(0, 4);
    const list = orders.filter((order) => has(order.number, order.customer) || (digits.length > 3 && order.phone.replace(/\D/g, "").includes(digits))).slice(0, 4);
    const people = [...new Map(list.map((order) => [cleanPhone(order.phone) || order.phone, order])).entries()].slice(0, 3);
    return { goods, list, people, none: !goods.length && !list.length };
  }, [text, orders, products]);
  const go = (href: string) => { setOpen(false); setText(""); router.push(href); };
  const row = "flex w-full items-center gap-3 rounded-[11px] px-2.5 py-2 text-left text-[15.5px] hover:bg-[#F6F0FF]";
  const label = cn("px-2.5 pb-1 pt-2 text-[14px] font-bold", muted);
  return (
    <div ref={area} className="relative w-full max-w-[560px]">
      <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2" />
      <input type="search" aria-label="Hammasidan qidirish" placeholder={`${words.one}, mijoz yoki ${words.item.toLowerCase()} qidirish`} value={text} onFocus={() => setOpen(true)} onChange={(event) => { setText(event.target.value); setOpen(true); }} className={cn(box, "h-[46px] !bg-[#F3F0FB] !pl-12")} />
      {open && found ? (
        <div className={cn(card, "absolute inset-x-0 top-[calc(100%+6px)] z-50 max-h-[calc(70vh/var(--ui))] overflow-y-auto p-1.5 shadow-[0_18px_44px_rgba(50,20,120,.2)]")}>
          {found.none ? <p className={cn("px-3 py-4 text-[15.5px]", muted)}>Hech narsa topilmadi.</p> : null}
          {found.list.length ? <div className={label}>{words.list}</div> : null}
          {found.list.map((order) => <button key={order.id} type="button" onClick={() => go(`/kabinet/buyurtmalar?id=${order.id}`)} className={row}><b>№{order.number}</b><span className="min-w-0 flex-1 truncate">{order.customer}</span><span className={muted}>{whenText(order.at)}</span></button>)}
          {found.goods.length ? <div className={label}>{words.goods}</div> : null}
          {found.goods.map((product) => <button key={product.id} type="button" onClick={() => go(`/kabinet/mahsulotlar?tahrir=${product.id}`)} className={row}><Photo src={product.image} size={38} /><span className="min-w-0 flex-1 truncate font-semibold">{product.name}</span><span className="tabular-nums">{product.price ? money(product.salePrice || product.price, style.currency) : ""}</span></button>)}
          {found.people.length ? <div className={label}>{words.people}</div> : null}
          {found.people.map(([id, order]) => <button key={id} type="button" onClick={() => go(`/kabinet/mijozlar?tel=${encodeURIComponent(id)}`)} className={row}><Face name={order.customer} size={34} /><span className="min-w-0 flex-1 truncate font-semibold">{order.customer}</span><span className={cn("tabular-nums", muted)}>{order.phone}</span></button>)}
        </div>
      ) : null}
    </div>
  );
}

function Frame({ children, foot }: { children: ReactNode; foot?: ReactNode }) {
  const plan = usePlanLabel();
  const path = usePathname();
  const params = useSearchParams();
  // An open product has its own row of buttons at the bottom.
  const editing = params.has("tahrir") || (path.endsWith("/mahsulotlar") && params.has("yangi"));
  const menu = useMenu();
  const sample = useSample();
  const { activeSiteId, products, account } = useApp();
  const [more, setMore] = useState(false);
  const site = useSite();
  const tabs = ["/kabinet", "/kabinet/buyurtmalar", "/kabinet/mahsulotlar", "/kabinet/mijozlar"].map((href) => menu.find((item) => item.href === href)!);
  const rest = [...menu.filter((item) => !tabs.includes(item)), { href: "/kabinet/tarif", label: "Tarif", icon: Crown }, { href: "/ilova", label: "Ilova", icon: MonitorSmartphone }, { href: "/kabinet/yordam", label: "Yordam", icon: CircleHelp }];
  return (
    <div className="shop-ui flex min-h-screen bg-[#F8F6FE] text-[#15103A] max-md:flex-col">
      <aside className="sticky top-0 z-40 hidden h-screen shrink-0 flex-col border-r border-[#E5DFF4] bg-[#FBFAFF] px-3 pb-3 pt-4 md:flex md:w-[78px] lg:w-[246px]">
        <Link href="/" className="mb-4 flex items-center gap-3 px-0.5 md:max-lg:justify-center lg:px-2"><LogoMark size={46} /><span className="leading-tight md:max-lg:hidden"><Wordmark className="!flex mb-1 text-[20px]" /><span className={cn("text-[14px]", muted)}>Do&apos;kon boshqaruvi</span></span></Link>
        <Switcher mini />
        <nav aria-label="Bo'limlar" className="side-scroll mt-4 flex-1 space-y-1 overflow-y-auto">
          {menu.map((item) => {
            const on = isOn(item.href, path);
            return <Link key={item.href} href={item.href} title={item.label} aria-current={on ? "page" : undefined} className={cn("relative flex h-[46px] items-center gap-3.5 [@media(max-height:920px)]:h-[39px] rounded-[12px] px-3.5 text-[16px] font-semibold tracking-[-0.01em] md:max-lg:justify-center md:max-lg:px-0", on ? "bg-[#6A11E8] text-white" : "hover:bg-[#F0E7FF]")}><item.icon className="size-[23px] shrink-0" strokeWidth={1.9} /><span className="flex-1 truncate md:max-lg:sr-only">{item.label}</span>{item.count ? <span className={cn("rounded-full px-2 py-0.5 text-[13.5px] font-extrabold tabular-nums md:max-lg:absolute md:max-lg:right-1 md:max-lg:top-0.5", on ? "bg-white text-[#5A0BCB]" : "bg-[#6A11E8] text-white")}>{item.count}</span> : null}</Link>;
          })}
        </nav>
        <Link href="/ilova" title="Ilova" className="mt-1 flex h-[44px] items-center gap-3.5 rounded-[12px] px-3.5 text-[15.5px] font-semibold hover:bg-[#F0E7FF] md:max-lg:justify-center md:max-lg:px-0"><MonitorSmartphone className="size-[22px]" strokeWidth={1.9} /><span className="md:max-lg:sr-only">Ilova</span></Link>
        <Link href="/kabinet/yordam" title="Yordam" className="mt-1 flex h-[44px] items-center gap-3.5 rounded-[12px] px-3.5 text-[15.5px] font-semibold hover:bg-[#F0E7FF] md:max-lg:justify-center md:max-lg:px-0"><CircleHelp className="size-[22px]" strokeWidth={1.9} /><span className="md:max-lg:sr-only">Yordam</span></Link>
        <Link href="/kabinet/tarif" title="Tarif" className="mt-2 flex items-center gap-3 rounded-[14px] bg-[#EDE2FF] p-3 hover:bg-[#E3D2FF] md:max-lg:justify-center"><Crown className="size-7 shrink-0 text-[#5A0BCB]" strokeWidth={1.8} /><span className="leading-tight md:max-lg:sr-only"><b className="block text-[15.5px] font-extrabold">{plan[0]}</b><span className="text-[14px] text-[#4B4569]">{plan[1]}</span></span></Link>
      </aside>

      <header className="border-b border-[#EDE8F7] bg-[#F8F6FE] px-4 pb-3 pt-3 md:hidden">
        <div className="flex items-center gap-3"><LogoMark size={46} /><span className="mr-auto leading-tight"><Wordmark className="!flex mb-1 text-[20px]" /><span className={cn("text-[14px]", muted)}>Do&apos;kon boshqaruvi</span></span><BellBox /><Link href="/kabinet/sozlamalar?bolim=hisob" aria-label="Hisobim"><Face name={account.name || site.name} size={46} /></Link></div>
      </header>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-30 hidden h-[70px] items-center justify-between gap-5 border-b border-[#E5DFF4] bg-[#F8F6FE] px-6 md:flex">
          <GlobalFind />
          <div className="flex items-center gap-4"><BellBox /><Link href="/kabinet/sozlamalar?bolim=hisob" className="flex items-center gap-3 rounded-[12px] p-1 hover:bg-[#F0E7FF]"><Face name={account.name || site.name} size={44} /><span className="leading-tight max-lg:hidden"><b className="block max-w-[170px] truncate text-[16px] font-extrabold">{account.name.trim() || site.name}</b><span className={cn("text-[14px]", muted)}>Do&apos;kon egasi</span></span></Link></div>
        </div>
        {sample ? <div role="status" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#FFE9B8] px-4 py-2 text-center text-[15px] font-semibold text-[#5A3500]">Bu namuna: ismlar va buyurtmalar o&apos;ylab topilgan.<button type="button" onClick={() => setSample(activeSiteId, false, products)} className="min-h-9 rounded-[10px] bg-white px-4 font-bold text-[#5A0BCB]">Namunani o&apos;chirish</button></div> : null}
        <main className="mx-auto w-full max-w-[1420px] flex-1 px-4 pb-6 pt-5 max-md:pb-[120px] md:px-6 md:pt-6">{children}</main>
        {editing ? null : foot}
      </div>
      <GlassTabs className="shop-tabs" tone="#5A0BCB" mark="#6A11E8" tabs={tabs.map((item) => ({ href: item.href, label: item.label, icon: item.icon, count: item.count, on: isOn(item.href, path) }))} more={{ label: "Yana", icon: Ellipsis, on: rest.some((item) => isOn(item.href, path)), open: more, click: () => setMore(true) }} />
      {more ? <Sheet title="Yana" close={() => setMore(false)}><div className="pb-2"><Switcher done={() => setMore(false)} /></div>{rest.map((item) => <Link key={item.href} href={item.href} onClick={() => setMore(false)} className="flex min-h-[58px] items-center gap-4 border-b border-[#EDE8F7] text-[18px] font-bold last:border-0"><span className={cn("grid size-10 place-items-center rounded-[12px]", isOn(item.href, path) ? "bg-[#6A11E8] text-white" : "bg-[#EDE2FF] text-[#5A0BCB]")}><item.icon className="size-[21px]" strokeWidth={1.9} /></span><span className="flex-1">{item.label}</span><ChevronRight className="size-5" /></Link>)}</Sheet> : null}
    </div>
  );
}

export function ShopShell({ children, foot }: { children: ReactNode; foot?: ReactNode }) {
  return <SampleLayer><Frame foot={foot}>{children}</Frame></SampleLayer>;
}
