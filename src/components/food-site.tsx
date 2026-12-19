"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { BarChart3, Check, ChevronDown, ChevronUp, Coins, CircleHelp, House, Image as ImageIcon, Info, MessageSquareQuote, PanelBottom, PanelTop, Phone, Sparkles, ChevronRight, Copy, Download, ExternalLink, Eye, EyeOff, Globe, Layers, LayoutGrid, Link2, Monitor, Palette, Pencil, QrCode, ShoppingCart, SlidersHorizontal, Settings, Smartphone, Soup, Tag, Users, UtensilsCrossed, X, Zap, RefreshCw, Rocket, type LucideIcon } from "lucide-react";
import { Card, Change, FoodHead, Title, paid } from "./food-admin";
import { Page, Tiles, plainButton, redButton, useTouch } from "./food-kit";
import { Swatches } from "./food-settings";
import { useApp } from "@/lib/data/store";
import { useSite } from "@/lib/own";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, SiteStyle } from "@/lib/data/types";

const SIGNS: Record<string, LucideIcon> = { header: PanelTop, hero: House, categories: LayoutGrid, products: UtensilsCrossed, features: Sparkles, about: Info, gallery: ImageIcon, testimonials: MessageSquareQuote, contact: Phone, faq: CircleHelp, promo: Tag, footer: PanelBottom };
const HEROES: [SiteStyle["heroLayout"], string][] = [["right", "Rasm o'ngda"], ["left", "Rasm chapda"], ["full", "To'liq rasm"]];

/** A tiny drawing of the first screen. */
function HeroDraw({ kind, color, image }: { kind: string; color: string; image: string }) {
  const photo = image ? <img src={image} alt="" className="size-full object-cover" /> : <span className="block size-full bg-[#e9d9cf]" />;
  const text = <span className="flex flex-col gap-1 p-2"><span className="h-1.5 w-9 rounded-full bg-current" /><span className="h-1.5 w-6 rounded-full bg-current opacity-60" /><span className="mt-0.5 h-2.5 w-7 rounded-full" style={{ background: color }} /></span>;
  if (kind !== "left" && kind !== "right") return <span className="relative block h-[62px] overflow-hidden rounded-[9px] text-white">{photo}<span className="absolute inset-0 flex items-center bg-black/45">{text}</span></span>;
  return <span className={cn("grid h-[62px] grid-cols-2 items-center overflow-hidden rounded-[9px] bg-[#f7f3f0] text-ink", kind === "left" && "[&>:first-child]:order-2")}>{text}<span className="h-full overflow-hidden">{photo}</span></span>;
}

/** The real site in a frame, scaled to the width it has. */
function Preview({ slug, phone, stamp }: { slug: string; phone: boolean; stamp: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useEffect(() => {
    const box = host.current;
    if (!box) return;
    const watch = new ResizeObserver(() => setRoom(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  const width = phone ? 390 : 1366;
  const shown = phone ? Math.min(room, 330) : room;
  const height = 618;
  const scale = shown / width;
  return (
    <div ref={host} className="mt-3">
      <div className={cn("mx-auto overflow-hidden bg-white", phone ? "rounded-[30px] border-[7px] border-[#17171b]" : "rounded-[16px] border border-line")} style={{ width: phone ? shown + 14 : undefined, height }}>
        {room ? <iframe key={`${stamp}-${phone}`} title="Sayt ko'rinishi" src={`/s/${slug}`} style={{ width, height: height / scale, transform: `scale(${scale})`, transformOrigin: "0 0", border: 0 }} /> : null}
      </div>
    </div>
  );
}

export function FoodSite() {
  const { orders, products, sections, style, slug, published, online, sites, activeSiteId, patchStyle, toggleSection, toast } = useApp();
  const site = useSite();
  const touch = useTouch();
  const [phone, setPhone] = useState(false);
  // Shablonning o'z ko'rinishi ro'yxatda bo'lmasa ham, unga qaytish mumkin.
  const [own] = useState(style.heroLayout);
  const heroes = HEROES.some(([kind]) => kind === own) ? HEROES : [[own, "Shablonniki"] as (typeof HEROES)[number], ...HEROES.slice(0, 2)];
  const [every, setEvery] = useState(false);
  const [now] = useState(() => Date.now());
  const [qr, setQr] = useState(false);
  const [stamp, setStamp] = useState(0);
  const code = useRef<HTMLDivElement>(null);
  const link = `https://${site.link}`;
  const age = (order: Order) => (order.at ? (now - new Date(order.at).getTime()) / 86_400_000 : 0);
  const month = orders.filter((order) => age(order) < 30);
  const older = orders.filter((order) => age(order) >= 30 && age(order) < 60);
  const sum = (list: Order[]) => list.reduce((total, order) => total + paid(order), 0);
  const seen = new Map<string, number>();
  for (const order of orders) seen.set(order.phone, Math.max(seen.get(order.phone) ?? 0, age(order)));
  const came = (from: number, to: number) => [...seen.values()].filter((days) => days >= from && days < to).length;
  const than = "Oldingi 30 kunga nisbatan";
  const marks: [string, string, LucideIcon][] = [["Dizayn va brend", "/studio/ranglar", Palette], ["Bo'limlar", "/studio/kontent", Layers], ["Sayt sozlamalari", "/kabinet/sozlamalar", Settings], ["Domen", "/studio/domen", Globe], ["Statistika", "/kabinet/analitika", BarChart3]];
  const template = sites.find((item) => item.id === activeSiteId)?.template;
  const changed = () => { touch(); window.setTimeout(() => setStamp((old) => old + 1), 350); };
  const copy = () => navigator.clipboard.writeText(link).then(() => toast("success", "Manzil nusxalandi"), () => toast("info", link));
  const saveQr = () => {
    const svg = code.current?.querySelector("svg");
    if (!svg) return;
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${slug}-qr.svg`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const quick: [string, string, LucideIcon][] = [["Sayt dizaynini tahrirlash", "/studio", Pencil], ["Menyu va taomlar", "/kabinet/menyu", Soup], ["Aksiya va promokodlar", "/kabinet/aksiyalar", Tag], ["Bo'limlarni tahrirlash", "/studio/kontent", Layers], ["Domen ulash", "/studio/domen", Globe], ["Sayt ma'lumotlari", "/kabinet/sozlamalar", SlidersHorizontal]];

  return (
    <Page red>
      <FoodHead icon={Monitor} title="Sayt" sub={`${site.name} saytini boshqaring, dizaynini sozlang va natijani ko'ring.`} />
      <nav aria-label="Sayt bo'limlari" className="side-scroll mt-[14px] flex gap-2 overflow-x-auto">
        <span aria-current="page" className="flex h-[44px] shrink-0 items-center gap-2.5 rounded-[13px] bg-[linear-gradient(90deg,#d60b0b,#6b0303)] px-[18px] text-[16px] font-medium text-white"><LayoutGrid className="size-5" strokeWidth={1.9} />Umumiy ko&apos;rinish</span>
        {marks.map(([label, href, Icon]) => <Link key={label} href={href} className="flex h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[13px] bg-white/70 px-[18px] text-[16px] font-medium text-ink shadow-[0_2px_10px_rgba(70,40,90,.04)] hover:bg-white"><Icon className="size-5" strokeWidth={1.9} />{label}</Link>)}
      </nav>
      <Tiles className="xl:grid-cols-[minmax(0,320fr)_minmax(0,308fr)_minmax(0,354fr)_minmax(0,338fr)]" items={[
        ["Saytdagi taomlar", `${products.filter((product) => product.active).length} ta`, Eye, undefined, "green"],
        ["Buyurtmalar, 30 kun", `${month.length} ta`, ShoppingCart, <Change key="a" now={month.length} before={older.length} title={than} />],
        ["Saytdan tushum, 30 kun", som(sum(month)), Coins, <Change key="b" now={sum(month)} before={sum(older)} title={than} />, "orange"],
        ["Yangi mijozlar, 30 kun", `${came(0, 30)} ta`, Users, <Change key="c" now={came(0, 30)} before={came(30, 60)} title={than} />],
      ]} />
      <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-2 xl:grid-cols-[minmax(0,308fr)_minmax(0,341fr)_minmax(0,686fr)]">
        <div className="min-w-0 space-y-4">
          <Card>
            <Title icon={Globe} text="Sayt holati" right={<span className={cn("rounded-full px-3 py-1 text-[13.5px] font-semibold", published ? "bg-[#dcf6e5] text-[#0b7431]" : "bg-[#fff1d9] text-[#8a5200]")}>{published ? "Faol" : "Qoralama"}</span>} />
            <p className="mt-2 text-[15.5px] leading-[1.4] text-body">{online ? "Saytingiz ishlayapti, uni hamma ochishi mumkin." : published ? "Sayt chop etilgan, lekin hozircha faqat shu brauzerda ochiladi." : "Saytni chop eting, shunda mijozlar ochadi."}</p>
            <div className="mt-3 flex items-center gap-2.5 rounded-[12px] border border-line bg-[#f8f8fc] px-3.5"><Link2 className="size-5 shrink-0" /><span className="min-w-0 flex-1 truncate py-3 text-[14.5px] font-medium text-ink">{link}</span><button type="button" aria-label="Manzildan nusxa olish" onClick={copy} className="grid size-9 shrink-0 place-items-center rounded-[9px] hover:bg-white"><Copy className="size-[19px]" /></button></div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {published ? <Link href={`/s/${slug}`} target="_blank" className={cn(plainButton, "h-[44px] text-[14.5px]")}><ExternalLink className="size-[18px]" /> Saytni ochish</Link> : <Link href="/studio/chop-etish" className={cn(redButton, "h-[44px] text-[14.5px]")}><Rocket className="size-[18px]" /> Chop etish</Link>}
              <button type="button" data-qr onClick={() => setQr(true)} className={cn(plainButton, "h-[44px] text-[14.5px]")}><QrCode className="size-[18px]" /> QR-kod</button>
            </div>
          </Card>
          <Card>
            <Title icon={Zap} text="Tezkor amallar" />
            <div className="mt-3 space-y-[9px]">{quick.map(([label, href, Icon]) => <Link key={label} href={href} className="flex h-[43px] items-center gap-3 rounded-[10px] bg-[linear-gradient(90deg,#ffebea,#fff0ef)] px-3 text-[15px] font-medium text-ink hover:bg-[#ffe4de]"><Icon className="size-[23px] shrink-0 text-[#f2170b]" /><span className="min-w-0 flex-1 truncate">{label}</span><ChevronRight className="size-5" /></Link>)}</div>
          </Card>
        </div>
        <div className="min-w-0 space-y-4">
          <Card>
            <Title icon={Layers} text="Bo'limlar" sub={undefined} right={<Link href="/studio/kontent" className="flex h-[32px] items-center gap-1.5 rounded-[10px] bg-[linear-gradient(90deg,#d60b0b,#8d0303)] px-3.5 text-[14px] font-medium text-white"><Pencil className="size-[15px]" /> Tahrirlash</Link>} />
            <ul className="mt-1.5 divide-y divide-line/60">{(every ? sections : sections.slice(0, 6)).map((section) => { const Icon = SIGNS[section.type] ?? Layers; return <li key={section.id} className="flex h-[41px] items-center gap-4"><Icon className={cn("size-[22px] shrink-0", section.hidden ? "text-muted" : "text-ink")} strokeWidth={1.9} /><span className={cn("min-w-0 flex-1 truncate text-[15.5px]", section.hidden ? "text-muted line-through" : "text-ink")}>{section.label}</span><button type="button" data-section={section.type} aria-pressed={!section.hidden} aria-label={`${section.label}: ${section.hidden ? "ko'rsatish" : "yashirish"}`} onClick={() => { toggleSection(section.id); changed(); }} className="grid size-9 place-items-center rounded-[10px] hover:bg-[#fff0ed]">{section.hidden ? <EyeOff className="size-5 text-muted" /> : <Eye className="size-5 text-ink" />}</button></li>; })}</ul>
            {sections.length > 6 ? <button type="button" aria-expanded={every} onClick={() => setEvery(!every)} className="flex h-[30px] w-full items-center justify-center gap-1.5 text-[14px] font-medium text-[#d10c0c]">{every ? <>Yig&apos;ish <ChevronUp className="size-4" /></> : <>Yana {sections.length - 6} ta bo&apos;lim <ChevronDown className="size-4" /></>}</button> : null}
          </Card>
          <Card>
            <Title icon={Palette} text="Dizayn va mavzu" right={template ? <span className="truncate pt-1 text-[13.5px] text-muted">{template}</span> : undefined} />
            <div className="mt-3 grid grid-cols-3 gap-2">{heroes.map(([kind, label]) => { const on = style.heroLayout === kind; return <button key={kind} type="button" aria-pressed={on} onClick={() => { patchStyle({ heroLayout: kind }); changed(); }} className="relative rounded-[12px] border-2 p-[3px] text-[12px] font-medium text-ink" style={{ borderColor: on ? "var(--food)" : "#e8e8f0" }}><HeroDraw kind={kind} color={style.primary} image={site.image} /><span className="block py-[2px]">{label}</span>{on ? <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-[color:var(--food)] text-white"><Check className="size-3" strokeWidth={3} /></span> : null}</button>; })}</div>
            <div className="mb-2 mt-2.5 text-[15px] text-ink">Asosiy rang</div>
            <Swatches wide value={style.primary} set={(primary) => { patchStyle({ primary }); changed(); }} />
            <Link href="/studio/ranglar" className={cn(plainButton, "mt-3 h-[42px] !bg-[#f5f4fb] text-[15.5px]")}><SlidersHorizontal className="size-5" /> Dizaynni sozlash</Link>
          </Card>
        </div>
        <Card className="min-w-0 lg:col-span-2 xl:col-span-1">
          <div className="flex flex-wrap items-center gap-3">
            <div className="mr-auto"><Title icon={Monitor} text="Sayt ko'rinishi (jonli)" /></div>
            <button type="button" aria-label="Yangilash" onClick={() => setStamp(stamp + 1)} className="grid size-[38px] place-items-center rounded-[11px] border border-line"><RefreshCw className="size-5" /></button>
            <span className="flex rounded-[13px] bg-[#f3f3f9] p-1">{([[false, "Kompyuter", Monitor], [true, "Telefon", Smartphone]] as const).map(([value, label, Icon]) => <button key={label} type="button" aria-pressed={phone === value} onClick={() => setPhone(value)} className={cn("flex h-[38px] items-center gap-2 rounded-[10px] px-3.5 text-[14.5px] font-semibold", phone === value ? "bg-[linear-gradient(90deg,#d60b0b,#6b0303)] text-white" : "text-ink")}><Icon className="size-[18px]" /> {label}</button>)}</span>
          </div>
          <Preview slug={slug} phone={phone} stamp={stamp} />
        </Card>
      </div>
      {qr ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#1a0d0a]/60 p-4" onClick={(event) => { if (event.target === event.currentTarget) setQr(false); }} onKeyDown={(event) => { if (event.key === "Escape") setQr(false); }}>
          <section role="dialog" aria-modal="true" aria-label="Sayt QR-kodi" className="relative w-full max-w-[380px] rounded-[22px] bg-white p-6 text-center">
            <button type="button" autoFocus aria-label="Yopish" onClick={() => setQr(false)} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-slate-100"><X className="size-5" /></button>
            <h2 className="text-[21px] font-extrabold text-ink">{site.name}</h2>
            <p className="text-[14.5px] text-muted">Stolga yoki qadoqqa yopishtiring: mijoz skanerlab menyuni ochadi.</p>
            <div ref={code} className="mx-auto mt-4 w-fit rounded-[16px] border border-line p-4"><QRCodeSVG value={link} size={220} title="Sayt manzili" /></div>
            {online ? null : <p className="mt-3 rounded-[12px] bg-[#fff3d9] px-3 py-2 text-[13.5px] text-[#7a4b00]">Sayt hali hammaga ochiq emas. Avval chop eting, keyin kodni bosmaga bering.</p>}
            <button type="button" onClick={saveQr} className={cn(redButton, "mt-4 h-[50px] w-full text-[16px]")}><Download className="size-5" /> Yuklab olish</button>
          </section>
        </div>
      ) : null}
    </Page>
  );
}
