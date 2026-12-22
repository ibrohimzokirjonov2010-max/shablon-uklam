"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowRight, BarChart3, Bell, Crown, ExternalLink, Globe, Home, Layers, LayoutGrid, Pencil, Plus, QrCode, Search, Settings, ShoppingBag, Sparkles, User, Users, X,
  type LucideIcon,
} from "lucide-react";
import { Brand, MiniSite, UserChip, W, mainBtn, softBtn } from "./wizard-ui";
import { useApp } from "@/lib/data/store";
import { addressOf } from "@/lib/own";
import { PLANS } from "@/lib/format";
import { cn } from "@/lib/cn";
import { resetWizard } from "@/lib/wizard";
import type { SiteCard } from "@/lib/data/types";

/** The owner's own home in Sayt Studio: their sites, plan and the way into each site's admin panel. */
export function CustomerPanel() {
  const app = useApp();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [qr, setQr] = useState<SiteCard | null>(null);
  const sites = app.own ? app.sites : [];
  const shown = sites.filter((site) => site.name.toLowerCase().includes(query.toLowerCase()));
  const contentOf = (site: SiteCard) => (site.id === app.activeSiteId ? { sections: app.sections, style: app.style, products: app.products, orders: app.orders } : app.saved[site.id]);
  const orders = sites.reduce((sum, site) => sum + (contentOf(site)?.orders.length ?? 0), 0);
  const people = new Set(sites.flatMap((site) => contentOf(site)?.orders.map((order) => order.phone) ?? [])).size;
  const live = sites.filter((site) => site.status === "published").length;
  const plan = PLANS.find((one) => one.id === app.account.plan) ?? PLANS[0];
  const go = (site: SiteCard, href: string) => { if (site.id !== app.activeSiteId) app.openSite(site.id); router.push(href); };
  const start = () => { resetWizard(); router.push("/boshlash"); };
  const name = app.account.name?.split(" ")[0] || "";
  const menu: [LucideIcon, string, string | (() => void), boolean?][] = [
    [Home, "Bosh sahifa", "/panel", true], [Layers, "Mening saytlarim", "#saytlar"], [Sparkles, "AI yordamchi", sites[0] ? () => go(sites.find((one) => one.id === app.activeSiteId) ?? sites[0], "/boshlash/ai-editor") : start],
    [Globe, "Domenlar", sites[0] ? () => go(sites.find((one) => one.id === app.activeSiteId) ?? sites[0], "/boshlash/nashr") : start], [Crown, "Tariflar", "/boshlash/tarif"], [ShoppingBag, "Biznes paneli", "/kabinet"], [Settings, "Sozlamalar", "/kabinet/sozlamalar"],
  ];
  const stats: [LucideIcon, string, number][] = [[LayoutGrid, "Faol saytlar", live], [Layers, "Jami saytlar", sites.length], [ShoppingBag, "Buyurtmalar", orders], [Users, "Mijozlar", people]];
  return (
    <div className="min-h-screen pb-28 lg:flex lg:pb-0" style={{ background: W.page, color: W.ink }}>
      <aside className="sticky top-0 hidden h-screen w-[290px] shrink-0 flex-col border-r bg-white/70 px-5 py-6 lg:flex" style={{ borderColor: W.line }}>
        <Brand />
        <nav className="mt-8 space-y-1.5">
          {menu.map(([Icon, label, target, on]) => {
            const cls = cn("flex w-full items-center gap-3.5 rounded-[14px] px-4 py-3 text-[17px] font-bold", on ? "bg-[#EFE4FF]" : "hover:bg-[#F6F0FF]");
            const body = <><Icon className="size-[22px]" style={{ color: on ? W.primary : W.muted }} /><span style={{ color: on ? W.primary : W.ink }}>{label}</span>{label === "AI yordamchi" ? <span className="ml-auto rounded-full bg-[#EFE4FF] px-2 py-0.5 text-[12px] font-bold" style={{ color: W.primary }}>Yangi</span> : null}</>;
            return typeof target === "string" ? <Link key={label} href={target} className={cls}>{body}</Link> : <button key={label} type="button" onClick={target} className={cls}>{body}</button>;
          })}
        </nav>
        <div className="mt-auto rounded-[20px] bg-[#F4ECFF] p-5">
          <Crown className="size-8" style={{ color: W.primary }} />
          <div className="mt-2 text-[19px] font-extrabold">Tarifingiz: {plan.name}</div>
          <p className="mt-1 text-[14px] font-semibold" style={{ color: W.muted }}>Ko&apos;proq sayt va imkoniyatlar uchun tarifni yangilang.</p>
          <Link href="/boshlash/tarif" className={cn(mainBtn, "mt-3 h-[46px] w-full text-[16px]")}>Tarifni yangilash <ArrowRight className="size-4" /></Link>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between gap-4 px-5 pt-4 sm:px-8">
          <div className="lg:hidden"><Brand small /></div>
          <div className="hidden lg:block"><h1 className="text-[30px] font-black tracking-[-0.045em]">Xush kelibsiz{name ? `, ${name}` : ""}!</h1><p className="text-[16px] font-semibold" style={{ color: W.muted }}>Saytlaringizni boshqaring, tahrirlang va rivojlantiring.</p></div>
          <div className="flex items-center gap-4"><Link href="/kabinet/buyurtmalar" aria-label="Buyurtmalar"><Bell className="size-6" /></Link><UserChip /></div>
        </header>
        <main className="space-y-5 px-4 py-5 sm:px-8">
          <div className="lg:hidden"><h1 className="text-[32px] font-black tracking-[-0.045em]">Mening saytlarim</h1><p className="text-[16px] font-semibold" style={{ color: W.muted }}>Saytlaringizni boshqaring va rivojlantiring.</p></div>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map(([Icon, label, value]) => <div key={label} className="flex items-center gap-3.5 rounded-[20px] border bg-white p-4" style={{ borderColor: W.line }}><span className="grid size-[52px] shrink-0 place-items-center rounded-[15px] bg-[#F3ECFF]" style={{ color: W.primary }}><Icon className="size-6" /></span><div><div className="text-[28px] font-black tracking-[-0.04em]">{value}</div><div className="text-[14.5px] font-bold" style={{ color: W.muted }}>{label}</div></div></div>)}
          </div>
          <div className="relative overflow-hidden rounded-[24px] p-5 text-white sm:p-7" style={{ background: "linear-gradient(120deg,#7B2CF0,#5A12D6 60%,#8B47FA)" }}>
            <div className="max-w-[560px]"><div className="text-[24px] font-black leading-tight tracking-[-0.04em] sm:text-[32px]">AI yordamchi bilan saytingizni yanada yaxshilang</div><p className="mt-1.5 text-[15.5px] font-semibold text-white/85">Oddiy tilda yozing: AI matn, rang va tartibni o&apos;zgartirishni taklif qiladi, siz tasdiqlaysiz.</p></div>
            <button type="button" onClick={() => (sites[0] ? go(sites.find((one) => one.id === app.activeSiteId) ?? sites[0], "/boshlash/ai-editor") : start())} className="mt-4 inline-flex h-[48px] items-center gap-2.5 rounded-[14px] bg-white px-5 text-[16px] font-extrabold" style={{ color: W.primary }}><Sparkles className="size-5" />AI bilan tahrirlash <ArrowRight className="size-5" /></button>
            <Sparkles className="absolute -right-4 -top-4 size-40 text-white/10" />
          </div>
          <section id="saytlar">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <h2 className="text-[24px] font-black tracking-[-0.04em]">Mening saytlarim</h2>
              <span className="rounded-full bg-[#EFE4FF] px-3 py-1 text-[14px] font-bold" style={{ color: W.primary }}>{sites.length} ta sayt</span>
              <label className="ml-auto flex h-[46px] min-w-0 items-center gap-2 rounded-[14px] border bg-white px-3 max-sm:w-full sm:w-[280px]" style={{ borderColor: W.line }}><Search className="size-5" style={{ color: W.muted }} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Sayt nomi bo'yicha qidirish..." className="min-w-0 flex-1 bg-transparent text-[15px] font-semibold outline-none" /></label>
              <button type="button" onClick={start} className={cn(mainBtn, "h-[46px] px-5 text-[16px] max-sm:hidden")}><Plus className="size-5" />Yangi sayt yaratish</button>
            </div>
            {shown.length ? (
              <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {shown.map((site) => {
                  const content = contentOf(site);
                  return (
                    <div key={site.id} className="overflow-hidden rounded-[22px] border bg-white" style={{ borderColor: W.line }}>
                      <div className="relative">
                        {content ? <MiniSite site={content} height={190} /> : <div className="h-[190px] bg-[#F3ECFF]" />}
                        <span className={cn("absolute right-3 top-3 rounded-full px-3 py-1 text-[13px] font-bold text-white", site.status === "published" ? "bg-[#16A34A]" : "bg-[#8A84AD]")}>{site.status === "published" ? "Faol" : "Qoralama"}</span>
                      </div>
                      <div className="p-4">
                        <div className="text-[20px] font-extrabold tracking-[-0.03em]">{site.name}</div>
                        <a href={`/s/${site.slug}`} target="_blank" rel="noreferrer" className="mt-0.5 flex items-center gap-1.5 truncate text-[14.5px] font-bold" style={{ color: W.primary }}>{addressOf(site.slug)}<ExternalLink className="size-4 shrink-0" /></a>
                        <div className="mt-3 grid grid-cols-4 gap-2">
                          {([[Pencil, "Tahrirlash", () => go(site, "/studio")], [Sparkles, "AI", () => go(site, "/boshlash/ai-editor")], [BarChart3, "Panel", () => go(site, "/kabinet")], [site.status === "published" ? QrCode : Globe, site.status === "published" ? "QR kod" : "Nashr", () => (site.status === "published" ? setQr(site) : go(site, "/boshlash/nashr"))]] as const).map(([Icon, label, act]) => (
                            <button key={label} type="button" onClick={act} className="flex flex-col items-center gap-1 rounded-[13px] bg-[#F6F1FE] px-1 py-2.5 text-[13px] font-bold hover:bg-[#EFE4FF]"><Icon className="size-5" style={{ color: W.primary }} />{label}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-[22px] border-2 border-dashed bg-white/60 p-8 text-center" style={{ borderColor: W.line }}>
                <div className="text-[20px] font-extrabold">{sites.length ? "Bunday nomli sayt yo'q" : "Hali saytingiz yo'q"}</div>
                <p className="mt-1 text-[15.5px] font-semibold" style={{ color: W.muted }}>8 ta oddiy qadam: yo&apos;nalish, ma&apos;lumot, dizayn va sayt tayyor.</p>
                <button type="button" onClick={start} className={cn(mainBtn, "mt-4 h-[52px] px-6 text-[17px]")}><Plus className="size-5" />Saytimni yaratish</button>
              </div>
            )}
          </section>
          <section className="lg:hidden">
            <h2 className="mb-2 text-[22px] font-black tracking-[-0.04em]">Tezkor amallar</h2>
            {([[Plus, "Yangi sayt yaratish", start], [LayoutGrid, "Shablonlar katalogi", () => router.push("/shablonlar")], [Crown, "Tarifni yangilash", () => router.push("/boshlash/tarif")]] as const).map(([Icon, label, act]) => <button key={label} type="button" onClick={act} className="mb-2.5 flex w-full items-center gap-3.5 rounded-[16px] border bg-white px-4 py-4 text-[18px] font-bold" style={{ borderColor: W.line }}><Icon className="size-6" style={{ color: W.primary }} />{label}<ArrowRight className="ml-auto size-5" style={{ color: W.muted }} /></button>)}
          </section>
          <div className="hidden items-center gap-5 rounded-[22px] border bg-white p-5 lg:flex" style={{ borderColor: W.line }}>
            <span className="grid size-[56px] place-items-center rounded-[16px] bg-[#F3ECFF]" style={{ color: W.primary }}><Crown className="size-7" /></span>
            <div className="flex-1"><div className="text-[19px] font-extrabold">Sizning tarifingiz: <span className="rounded-full bg-[#EFE4FF] px-3 py-0.5" style={{ color: W.primary }}>{plan.name}</span></div><div className="text-[14.5px] font-semibold" style={{ color: W.muted }}>{plan.sites} · {plan.products}. Onlayn to&apos;lov ulangach, to&apos;lov shu yerda ko&apos;rinadi.</div></div>
            <Link href="/boshlash/tarif" className={cn(softBtn, "h-[50px] px-6 text-[16px]")}>Tarifni yangilash</Link>
          </div>
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-white/95 px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur lg:hidden" style={{ borderColor: W.line }}>
        {([[Home, "Bosh sahifa", () => window.scrollTo({ top: 0, behavior: "smooth" }), true], [Layers, "Saytlar", () => document.getElementById("saytlar")?.scrollIntoView({ behavior: "smooth" })], [Plus, "Yangi sayt", start], [Crown, "Tariflar", () => router.push("/boshlash/tarif")], [User, "Profil", () => router.push("/kabinet/sozlamalar")]] as const).map(([Icon, label, act, on]) => (
          <button key={label} type="button" onClick={act} className={cn("flex flex-col items-center gap-1 rounded-[14px] py-1.5 text-[12.5px] font-bold", on && "bg-[#EFE4FF]")} style={{ color: on ? W.primary : W.ink }}><Icon className="size-6" />{label}</button>
        ))}
      </nav>
      {qr ? (
        <div role="dialog" aria-modal aria-label="QR kod" className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setQr(null)}>
          <div className="w-full max-w-[340px] rounded-[24px] bg-white p-6 text-center" onClick={(event) => event.stopPropagation()}>
            <button type="button" aria-label="Yopish" onClick={() => setQr(null)} className="ml-auto grid size-8 place-items-center rounded-full bg-[#F3EEFB]"><X className="size-4" /></button>
            <QRCodeSVG value={`https://${addressOf(qr.slug)}`} size={220} className="mx-auto" />
            <div className="mt-3 text-[18px] font-extrabold">{qr.name}</div>
            <div className="text-[14px] font-semibold" style={{ color: W.muted }}>{addressOf(qr.slug)}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
