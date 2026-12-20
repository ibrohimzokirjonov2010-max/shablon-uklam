"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BarChart3, Check, CreditCard, ExternalLink, Gem, Gift, LayoutGrid, Link2, List, MoreHorizontal, Pencil, Plus, Search, Truck } from "lucide-react";
import { sitePreviews, templates } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { addressOf } from "@/lib/own";
import { cn } from "@/lib/cn";
import { Card, Chips, lilacBtn, mainBtn, PageHead, PerfumeIcon, PhoneTop, softBtn, somText, stickyPhone, useGo } from "./atir-kit";
import { ShoppingCart, Users, Globe, Package } from "lucide-react";
import type { SiteStatus } from "@/lib/data/types";

type Tab = "all" | SiteStatus;
const LOOK: Record<SiteStatus, [string, string, string]> = { published: ["Faol", "bg-[#e3f6e6] text-[#1d8a3a]", "bg-[#22b14c]"], paused: ["Nofaol", "bg-[#f0eef4] text-[#5f5870]", "bg-[#a29bb0]"], draft: ["Qoralama", "bg-[#fff0dc] text-[#c4610a]", "bg-[#f08a1c]"] };

/** Every perfume site of the owner, with filters, search and the two ways of looking at them. */
export function AtirSites() {
  const { sites: all, activeSiteId, sections, saved, openSite, deleteSite, toast } = useApp();
  const router = useRouter();
  const params = useSearchParams();
  const goto = useGo();
  const sites = all.filter((site) => site.id !== "aroma" && site.id !== "moda");
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [list, setList] = useState(false);
  const [menu, setMenu] = useState("");
  const count = (status: SiteStatus) => sites.filter((site) => site.status === status).length;
  const rows = sites.filter((site) => (tab === "all" || site.status === tab) && `${site.name} ${site.slug}`.toLowerCase().includes(query.trim().toLowerCase()));
  const cover = (id: string) => String((id === activeSiteId ? sections : saved[id]?.sections ?? []).find((section) => section.type === "hero")?.data.image || "");
  const preview = (id: string, template: string) => templates.find((item) => item.name === template)?.preview ?? (cover(id) || sitePreviews.aroma);
  const go = (id: string, path: string) => { openSite(id); router.push(path); };
  const copy = async (link: string) => { await navigator.clipboard?.writeText(`https://${link}`).catch(() => undefined); toast("success", "Manzil nusxalandi"); };
  const opened = sites.find((site) => site.id === params.get("sayt"));
  if (opened) return <SitePage id={opened.id} preview={preview(opened.id, opened.template)} open={go} />;
  return (
    <div className="space-y-[20px] max-md:space-y-[14px]">
      <PageHead icon={PlusBottle} title="Saytlarim" sub="Atir do'konlaringiz uchun yaratilgan saytlar. Ularni boshqaring, tahrirlang va rivojlantiring." me={false}>
        <Link href="/boshlash" className={cn(mainBtn, "order-last h-[56px] px-[30px] text-[19px] max-md:hidden")}><Plus className="size-[22px]" /> Yangi sayt</Link>
      </PageHead>
      <section className="relative flex min-h-[212px] overflow-hidden rounded-[22px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_45%,#5a1d5f)] text-white shadow-[0_14px_34px_rgba(60,15,80,.22)] max-md:min-h-[190px] max-md:flex-col">
        <div className="relative z-10 px-[60px] py-[24px] max-md:px-[20px] max-md:py-[18px]">
          <h2 className="max-w-[430px] text-[33px] font-semibold leading-[1.25] tracking-[-0.03em] max-md:text-[23px]">Atir do&apos;koni uchun <span className="underline decoration-white/40 decoration-1 underline-offset-[10px]">professional sayt yarating</span></h2>
          <ul className="mt-[18px] grid grid-cols-[auto_auto] gap-x-[44px] gap-y-[12px] text-[17px] max-md:gap-x-[16px] max-md:text-[14px]">
            {["Hazir shablonlar", "Onlayn buyurtma", "Mahsulot katalogi", "To'lov qabul qilish"].map((text) => <li key={text} className="flex items-center gap-[12px]"><Check className="size-[21px] text-[#f2c14e]" strokeWidth={2.2} />{text}</li>)}
          </ul>
        </div>
        <img src="/design/atir/banner-saytlar.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[52%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_30%)] max-md:w-[46%] max-md:opacity-60" />
      </section>
      <div className="flex flex-wrap items-center gap-[12px]">
        <Chips label="Saytlar holati" value={tab} set={setTab} className="mr-auto max-md:w-full" items={[["all", `Barchasi (${sites.length})`, LayoutGrid], ["published", `Faol (${count("published")})`, <span key="d" className="size-[10px] rounded-full bg-[#22b14c]" />], ["paused", `Nofaol (${count("paused")})`, <span key="p" className="size-[10px] rounded-full bg-[#a29bb0]" />], ["draft", `Qoralama (${count("draft")})`, Pencil]]} />
        <label className="relative flex h-[50px] w-[390px] items-center max-md:h-[46px] max-md:flex-1"><Search className="pointer-events-none absolute left-[16px] size-[21px]" /><input type="search" aria-label="Sayt nomini qidirish" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Sayt nomini qidirish..." className="h-full w-full rounded-[13px] border border-[#ebe2f3] bg-white pl-[48px] pr-3 text-[16px] outline-none placeholder:text-[#6f6880] focus:border-[#8a3db0]" /></label>
        <div className="flex gap-[6px]">
          {[[false, LayoutGrid, "Katak ko'rinish"], [true, List, "Ro'yxat ko'rinish"]].map(([on, Icon, name]) => { const Glyph = Icon as typeof List; return <button key={String(on)} type="button" aria-label={String(name)} aria-pressed={list === on} onClick={() => setList(Boolean(on))} className={cn("grid size-[50px] place-items-center rounded-[13px] border", list === on ? "border-transparent bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white" : "border-[#ebe2f3] bg-white")}><Glyph className="size-[23px]" /></button>; })}
        </div>
      </div>
      <div className={cn("grid gap-[20px]", list ? "grid-cols-1" : "grid-cols-3 max-xl:grid-cols-2 max-md:grid-cols-1")}>
        {rows.map((site) => {
          const [label, tone, dot] = LOOK[site.status];
          const link = addressOf(site.slug);
          return (
            <Card key={site.id} className={cn("relative p-[8px] max-md:flex max-md:items-center max-md:gap-[12px]", list && "flex items-center gap-[18px]", site.id === activeSiteId && "ring-1 ring-[#d9c2ec]")}>
              <button type="button" onClick={() => (window.matchMedia("(max-width: 767px)").matches ? goto({ sayt: site.id }) : go(site.id, "/studio"))} className={cn("block overflow-hidden rounded-[13px] bg-[#1b1320] max-md:aspect-auto max-md:h-[120px] max-md:w-[132px] max-md:shrink-0", list ? "h-[110px] w-[180px] shrink-0" : "aspect-[1.62] w-full")}><img src={preview(site.id, site.template)} alt={`${site.name} sayti`} className="size-full object-cover object-top" /></button>
              <div className={cn("px-[12px] pb-[6px] pt-[12px] max-md:min-w-0 max-md:flex-1 max-md:p-0", list && "flex min-w-0 flex-1 flex-wrap items-center gap-x-[18px] gap-y-2 p-0")}>
                <span className={cn("inline-flex h-[26px] items-center gap-[7px] rounded-full px-[10px] text-[14px] font-medium", tone)}><span className={cn("size-[8px] rounded-full", dot)} />{label}</span>
                <div className={cn("mt-[6px] flex items-center gap-2", list && "mt-0 min-w-[220px] flex-1")}>
                  <button type="button" onClick={() => goto({ sayt: site.id })} className="min-w-0 flex-1 truncate text-left text-[23px] font-bold tracking-[-0.03em] max-md:text-[19px]">{site.name}</button>
                  <a href={`/s/${site.slug}`} target="_blank" rel="noreferrer" aria-label={`${site.name} saytini ochish`} className="grid size-[36px] place-items-center rounded-[9px] hover:bg-[#f6eefb]"><ExternalLink className="size-[22px]" strokeWidth={1.7} /></a>
                </div>
                <button type="button" onClick={() => copy(link)} title="Nusxa olish" className={cn("mt-[2px] flex max-w-full items-center gap-[8px] text-[15.5px] text-[#4f4860] hover:text-[#6b2190] max-md:text-[13px]", list && "mt-0")}><Link2 className="size-[17px] shrink-0" /><span className="truncate">{link}</span></button>
                <div className={cn("mt-[16px] flex gap-[10px] max-md:mt-[8px]", list && "mt-0")}>
                  <button type="button" onClick={() => go(site.id, "/studio")} className={cn(lilacBtn, "h-[48px] flex-1 px-[22px] text-[18px] max-md:h-[40px] max-md:px-[10px] max-md:text-[15px]")}><Pencil className="size-[20px]" /> Tahrirlash</button>
                  <button type="button" aria-label="Statistika" onClick={() => go(site.id, "/kabinet/analitika")} className={cn(softBtn, "size-[48px] px-0 max-md:hidden")}><BarChart3 className="size-[22px]" strokeWidth={1.7} /></button>
                  <div className="relative">
                    <button type="button" aria-label="Yana" aria-expanded={menu === site.id} onClick={() => setMenu(menu === site.id ? "" : site.id)} className={cn(softBtn, "size-[48px] px-0 max-md:size-[40px]")}><MoreHorizontal className="size-[22px]" /></button>
                    {menu === site.id ? (
                      <div className="absolute bottom-[54px] right-0 z-20 w-[210px] rounded-[14px] border border-[#f0e8f6] bg-white p-[6px] text-[15px] shadow-[0_16px_40px_rgba(60,20,90,.16)]">
                        <button type="button" onClick={() => go(site.id, "/kabinet/buyurtmalar")} className="block w-full rounded-[9px] px-3 py-2 text-left hover:bg-[#f8f2fc]">Buyurtmalarni ochish</button>
                        <button type="button" onClick={() => go(site.id, "/studio/domen")} className="block w-full rounded-[9px] px-3 py-2 text-left hover:bg-[#f8f2fc]">Domen ulash</button>
                        <button type="button" onClick={() => { setMenu(""); void copy(link); }} className="block w-full rounded-[9px] px-3 py-2 text-left hover:bg-[#f8f2fc]">Manzildan nusxa olish</button>
                        {site.status === "draft" ? <button type="button" onClick={() => { setMenu(""); if (!window.confirm(`"${site.name}" qoralamasi o'chirilsinmi? Uni qaytarib bo'lmaydi.`)) return; deleteSite(site.id); toast("success", "Qoralama o'chirildi"); }} className="block w-full rounded-[9px] px-3 py-2 text-left text-[#d3203f] hover:bg-[#fff3f5]">O&apos;chirish</button> : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
        <Link href="/boshlash" className={cn("flex flex-col items-center justify-center rounded-[18px] border-2 border-dashed max-md:hidden border-[#d9c2ec] bg-white/60 px-[30px] py-[30px] text-center hover:bg-white", list ? "min-h-[130px]" : "min-h-[420px] max-md:min-h-[260px]")}>
          <PlusBottle className="size-[62px] text-[#6b2190]" strokeWidth={1.5} />
          <b className="mt-[18px] text-[23px] font-bold tracking-[-0.03em]">Yangi atir sayti yaratish</b>
          <span className="mt-[8px] max-w-[300px] text-[16px] leading-[1.45] text-[#4f4860]">Tayyor atir do&apos;koni shablonlarini tanlang va bir necha daqiqada saytingizni yarating.</span>
          <span className={cn(mainBtn, "mt-[24px] h-[54px] px-[32px] text-[18px]")}><Plus className="size-[21px]" /> Yangi sayt yaratish</span>
        </Link>
      </div>
      {!rows.length && query ? <p className="text-center text-[16px] text-[#5f5870]">&quot;{query}&quot; bo&apos;yicha sayt topilmadi.</p> : null}
      <Card className="flex flex-wrap items-center gap-x-[22px] gap-y-[12px] bg-[linear-gradient(90deg,#fbf6fe,#fff)] px-[26px] py-[18px] max-md:px-[16px]">
        <div className="flex items-center gap-[16px] pr-[22px] md:border-r md:border-[#eee5f5]"><Gem className="size-[44px] text-[#8a3db0]" strokeWidth={1.4} /><b className="text-[21px] font-bold leading-[1.2] tracking-[-0.03em]">Atir do&apos;koni uchun<br />maxsus imkoniyatlar</b></div>
        {([[PerfumeIcon, "Atirlar katalogi", "", "/kabinet/mahsulotlar"], [CreditCard, "Onlayn to'lov", "(Click, Payme, Uzum)", "/kabinet/sozlamalar"], [Gift, "Aksiyalar va", "chegirmalar", "/kabinet/aksiyalar"], [Truck, "Yetkazib berish", "narxi va hududlari", "/kabinet/sozlamalar?bolim=yetkazish"]] as const).map(([Icon, one, two, href], index) => (
          <Link key={one} href={href} className={cn("flex flex-1 items-center gap-[12px] text-[16px] leading-[1.3] hover:text-[#6b2190] max-md:min-w-[45%]", index < 3 && "md:border-r md:border-[#eee5f5] md:pr-[18px]")}><Icon className="size-[32px] shrink-0 text-[#7a2a9b]" strokeWidth={1.5} /><span>{one}{two ? <><br /><span className="text-[#4f4860]">{two}</span></> : null}</span></Link>
        ))}
      </Card>
      <Link href="/boshlash" aria-label="Yangi sayt" className="fixed bottom-[96px] right-[18px] z-30 grid size-[62px] place-items-center rounded-full bg-[linear-gradient(135deg,#8a3db0,#561874)] text-white shadow-[0_12px_26px_rgba(92,26,123,.4)] md:hidden"><Plus className="size-[30px]" /></Link>
    </div>
  );
}

/** One site at a glance on a phone. */
function SitePage({ id, preview, open }: { id: string; preview: string; open: (id: string, path: string) => void }) {
  const { sites, activeSiteId, orders, products, saved } = useApp();
  const site = sites.find((one) => one.id === id)!;
  const content = id === activeSiteId ? { orders, products } : { orders: saved[id]?.orders ?? [], products: saved[id]?.products ?? [] };
  const [label, tone, dot] = LOOK[site.status];
  const money = content.orders.filter((order) => order.status !== "bekor").reduce((sum, order) => sum + order.total, 0);
  const row = "flex min-h-[52px] w-full items-center gap-[14px] border-b border-[#f3edf8] px-[14px] text-left text-[16px] last:border-0";
  return (
    <div className="mx-auto max-w-[560px] space-y-[14px] pb-[70px]">
      <PhoneTop title="Sayt haqida" back="/kabinet" />
      <div className="relative overflow-hidden rounded-[20px] bg-[#1b1320]"><img src={preview} alt={`${site.name} sayti`} className="aspect-[1.75] w-full object-cover object-top" /><span className={cn("absolute left-[12px] top-[12px] inline-flex h-[30px] items-center gap-[7px] rounded-full bg-white px-[12px] text-[14px] font-medium")}><span className={cn("size-[9px] rounded-full", dot)} />{label}</span></div>
      <div><h2 className="text-[27px] font-bold tracking-[-0.03em]">{site.name}</h2><p className="text-[15px] text-[#4f4860]">{addressOf(site.slug)}</p></div>
      <Card className="overflow-hidden">
        <button type="button" onClick={() => open(id, "/kabinet/buyurtmalar")} className={row}><ShoppingCart className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Buyurtmalar</span><span>{content.orders.length} ta</span><ChevronRight /></button>
        <button type="button" onClick={() => open(id, "/kabinet/mahsulotlar")} className={row}><Package className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Mahsulotlar</span><span>{content.products.length} ta</span><ChevronRight /></button>
        <button type="button" onClick={() => open(id, "/kabinet/mijozlar")} className={row}><Users className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Tushum</span><span>{somText(money)}</span><ChevronRight /></button>
        <button type="button" onClick={() => open(id, "/studio/domen")} className={row}><Globe className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Domen</span><span className={cn("rounded-full px-[10px] py-[2px] text-[13.5px]", tone)}>{site.domain || "ulanmagan"}</span><ChevronRight /></button>
      </Card>
      <div className={cn("flex gap-[10px]", stickyPhone)}><button type="button" onClick={() => open(id, "/studio")} className={cn(mainBtn, "h-[54px] flex-1 text-[18px]")}><Pencil className="size-[20px]" />Tahrirlash</button><a href={`/s/${site.slug}`} target="_blank" rel="noreferrer" aria-label="Saytni ochish" className={cn(softBtn, "size-[54px] px-0")}><ExternalLink className="size-[22px]" /></a></div>
    </div>
  );
}
function ChevronRight() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-[18px]" aria-hidden><path d="m9 6 6 6-6 6" /></svg>;
}

/** A bottle with a plus, the mark of a new perfume site. */
function PlusBottle({ className, strokeWidth = 1.6 }: { className?: string; strokeWidth?: number }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M10 2.5h4v3h-4z" /><path d="M7 7.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V19a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 19Z" /><path d="M12 11v6M9 14h6" /></svg>;
}
