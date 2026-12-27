"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { NEWER, useTouch } from "./food-kit";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { alertStore, changedStore } from "@/lib/device";
import { browserApi, localKey, serverApi, type Api } from "@/lib/klub/browser";
import { goodsOf, hallPhoto, klubOf, placeOf, type Klub } from "@/lib/klub/catalog";
import { KLUB_PANEL_CSS } from "@/lib/klub-css";
import { publishSite } from "@/lib/online";
import { useSite } from "@/lib/own";
import { cleanPhone, showPhone } from "@/lib/phone";

/**
 * The panel of a computer club: BeZone's own admin (lib/klub/panel.js) as the frame of the cabinet.
 * Its screens stand on the cabinet's addresses; the other pages of Sayt Studio (plan, domain, account) open beside the same menu.
 */
type Engine = { show: (at: [string, string]) => void; open: (code: string) => void; again: () => void };
const PATHS: Record<string, string> = { bugun: "/kabinet", zal: "/kabinet/kalendar", bronlar: "/kabinet/buyurtmalar", mijozlar: "/kabinet/mijozlar", hisobot: "/kabinet/analitika", soz: "/kabinet/mahsulotlar", sayt: "/kabinet/sayt", yana: "/kabinet/menyu" };
const PAGES = [
  ["/studio", "pc", "Sayt ko‘rinishi", "Matn, rang va dizaynni o‘zgartirish"], ["/kabinet/sozlamalar", "gear", "Klub ma’lumotlari", "Nomi, logotip, telefon, Telegram va Instagram"], ["/kabinet/sozlamalar?bolim=ulanish", "bell", "Xabarlar", "Yangi bron kelsa, telefonga xabar"],
  ["/kabinet/domen", "pin", "Domen", "Saytning o‘z manzili"], ["/kabinet/tarif", "card", "Tarif", "To‘lov va muddat"], ["/kabinet/connector", "move", "Connector", "Boshqa dasturlarni ulash"],
  ["/kabinet/saytlar", "list", "Barcha saytlarim", "Boshqa saytga o‘tish yoki yangisini ochish"], ["/kabinet/sozlamalar?bolim=hisob", "users", "Hisobim", "Ismingiz va boshqa qurilmada ochish"], ["/ilova", "down", "Ilova", "Panelni telefonga o‘rnatish"], ["/kabinet/yordam", "tg", "Yordam", "Savol berish"],
] as const;
const html = (text: string) => text.replace(/[&<>"']/g, (one) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[one]!);
const EMPTY = { __html: "" };
const Box = ({ name, className }: { name: string; className?: string }) => <div className={cn("kl-all live adm", className)}><div className="kl-in" data-k={name} dangerouslySetInnerHTML={EMPTY} /></div>;
let count = 0;

export function KlubShell({ children, foot }: { children: ReactNode; foot?: ReactNode }) {
  const app = useApp(), site = useSite(), router = useRouter(), path = usePathname(), params = useSearchParams(), touch = useTouch();
  const cat = useMemo(() => klubOf(app.style, app.products, placeOf(app.sections)), [app.style, app.products, app.sections]);
  const at = Object.keys(PATHS).find((one) => PATHS[one] === path) ?? "", sub = at === "soz" ? params.get("bolim") ?? "" : "", code = params.get("kod") ?? "";
  const root = useRef<HTMLDivElement>(null), engine = useRef<Engine | null>(null), wish = useRef<((done: boolean) => void) | null>(null);
  const now = useRef({ app, site, cat, at, sub, touch, router });
  const [badge, setBadge] = useState(0);
  const ready = Boolean(cat);

  /* the owner's change is in the site's data first, then the whole site goes to the visitors */
  const send = useCallback(async () => {
    const { app: here, site: mine } = now.current, result = await publishSite(here, here.slug, mine.name);
    if (result.state === "newer") { window.dispatchEvent(new Event(NEWER)); return false; }
    if (!("token" in result)) return false;
    here.publish(here.slug, { online: result.state === "online", token: result.token });
    changedStore.write({ ...changedStore.read(), [here.activeSiteId]: false });
    return true;
  }, []);
  useEffect(() => {
    const old = now.current.cat;
    now.current = { app, site, cat, at, sub, touch, router };
    if (old !== cat && cat) engine.current?.again();
    const done = wish.current;
    if (done && old !== cat) { wish.current = null; void send().then(done, () => done(false)); }
  });

  const slug = app.slug, token = app.token ?? "", online = app.online, logo = String(app.sections.find((section) => section.type === "header")?.data.logoImage ?? ""), known = Boolean(cat?.known), name = site.name;
  useEffect(() => {
    const node = root.current;
    if (!node || !ready) return;
    let gone = false;
    const offs: (() => void)[] = [], first = () => now.current.cat!;
    const api: Api = online && token ? serverApi(slug, token) : browserApi(first, localKey(slug), true);
    const env = {
      root: node, get out() { return node.querySelector('[data-k="over"] .kl-out')!; }, no: `p${++count}`, live: true, known, name, key: `saytstudio-klub-panel-${slug}-`, api, cat: first, gone: () => gone, off: (fn: () => void) => { offs.push(fn); }, lang: "uz",
      url: `/s/${slug}`, pages: PAGES, view: () => [now.current.at, now.current.sub], path: (view: string, part?: string) => `${PATHS[view]}${part ? `?bolim=${part}` : ""}`,
      push: (to: string) => now.current.router.push(to), count: setBadge, denied: () => now.current.app.toast("error", "Bu qurilma saytdan uzilgan. Hisobingizga qayta kiring"),
      loud: () => alertStore.read().sound, setLoud: (sound: boolean) => alertStore.write({ ...alertStore.read(), sound }), id: (kind: string) => now.current.app.newId(kind),
      mark: () => (known ? '<img src="/klub/logo.webp" alt="" width="84" height="86">' : /^(data:|https?:)/.test(logo) ? `<img class="own" src="${html(logo)}" alt="">` : `<b class="wm">${html(name)}</b>`),
      save: async (next: Klub) => {
        const { app: here, cat: old } = now.current, goods = goodsOf(next.zones, hallPhoto), waits = Boolean(changedStore.read()[here.activeSiteId]);
        const live = here.online && !waits ? new Promise<boolean>((done) => { wish.current = done; }) : null;
        here.patchStyle({ klub: next });
        for (const one of goods) { const had = here.products.find((item) => item.id === one.id); if (!had) here.upsertProduct(one); else if (had.name !== one.name || had.price !== one.price || had.stock !== one.stock) here.upsertProduct({ ...had, name: one.name, price: one.price, stock: one.stock }); }
        for (const one of old?.zones ?? []) if (!next.zones.some((zone) => zone.id === one.id)) here.removeProduct(one.id);
        const [only] = next.branches;
        if (next.branches.length === 1 && !next.known) for (const section of here.sections) { const phone = only.phone ? showPhone(only.phone) : ""; if (section.type === "contact") here.patchSection(section.id, { phone, address: only.address.uz }); if (section.type === "header") here.patchSection(section.id, { phone }); }
        now.current.touch();
        if (live && !(await live)) here.toast("info", "Saqlandi. Saytga chiqishi uchun pastdagi tugmani bosing");
      },
    };
    void import("@/lib/klub/panel").then(({ mountPanel }) => { if (!gone) engine.current = mountPanel(env) as Engine; });
    return () => { gone = true; engine.current = null; while (offs.length) offs.pop()!(); node.querySelectorAll("dialog").forEach((one) => one.remove()); document.documentElement.classList.remove("kl-lock"); };
  }, [ready, slug, token, online, known, name, logo]);

  useEffect(() => { engine.current?.show([at, sub]); if (at) window.scrollTo(0, 0); }, [at, sub]);
  useEffect(() => { if (code) { const wait = window.setInterval(() => { if (engine.current) { window.clearInterval(wait); engine.current.open(code); router.replace("/kabinet/buyurtmalar"); } }, 120); return () => window.clearInterval(wait); } }, [code, router]);
  useEffect(() => { const old = document.title.replace(/^\(\d+\) /, ""); document.title = badge ? `(${badge}) ${old}` : old; }, [badge, path]);

  return (
    <div ref={root} className="klub-ui shop-ui flex min-h-screen bg-[#07060c] max-md:flex-col">
      <style>{KLUB_PANEL_CSS}</style>
      <Box name="side" className="klub-side" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Box name="main" className={cn("flex-1", !at && "hidden")} />
        {at ? null : <main className="klub-page flex-1 bg-[#FAF7F3] px-4 pb-[120px] pt-5 text-[#15103A] md:px-6 md:pb-8 md:pt-6"><div className="mx-auto w-full max-w-[1420px]">{children}</div></main>}
        {foot}
      </div>
      <Box name="bar" />
      <div className="kl-all live adm klub-over" data-k="over"><div className="kl-in"><div className="kl-out" /><div id="toast" className="glass" role="status" aria-live="polite" /></div></div>
    </div>
  );
}
