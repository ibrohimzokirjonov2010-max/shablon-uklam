"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ShopProvider, withPrices, type ShopSite } from "@/components/shop";
import { AppBack } from "@/components/install";
import { Storefront } from "@/components/storefront";
import { useApp } from "@/lib/data/store";

type Remote = { slug: string; state: "ok"; name: string; site: ShopSite } | { slug: string; state: "none" | "error" };

export default function PublicSite() {
  const params = useParams<{ slug: string }>();
  const app = useApp();
  const { own, sites, activeSiteId, saved } = app;
  const [ready, setReady] = useState(false);
  const [remote, setRemote] = useState<Remote | null>(null);
  // Tahrirlanayotgan sayt shu brauzerdan ochiladi, qolganlari serverdan.
  const card = sites.find((item) => item.slug === params.slug);
  const content = !card ? null : !own || card.id === activeSiteId ? app : saved[card.id];
  const local = Boolean(content);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!ready || local) return;
    let alive = true;
    const slug = params.slug;
    const done = (next: Remote) => { if (alive) setRemote(next); };
    fetch(`/api/sayt?slug=${encodeURIComponent(slug)}`)
      .then(async (response) => {
        if (!response.ok) return done({ slug, state: response.status === 502 ? "error" : "none" });
        const { name, data } = await response.json();
        done({ slug, state: "ok", name, site: data });
      })
      .catch(() => done({ slug, state: "error" }));
    return () => { alive = false; };
  }, [ready, local, params.slug]);

  // Egasi o'z saytini shu brauzerda ochsa ham, karta to'lovi mijozdagidek ko'rinadi.
  const [pays, setPays] = useState(false);
  const mine = Boolean(own && content?.online);
  useEffect(() => {
    if (!ready || !mine) return;
    let alive = true;
    fetch(`/api/sayt?slug=${encodeURIComponent(params.slug)}&faqat=karta`).then((response) => (response.ok ? response.json() : null)).catch(() => null).then((answer) => { if (alive) setPays(Boolean(answer?.card)); });
    return () => { alive = false; };
  }, [ready, mine, params.slug]);

  const found = remote?.slug === params.slug ? remote : null;
  const raw: ShopSite | null = content ? { niche: card?.niche, sections: content.sections, style: content.style, products: content.products, promo: content.promos.some((one) => one.active), card: mine && pays } : found?.state === "ok" ? found.site : null;
  const site = raw && withPrices(raw);
  const name = card?.name ?? (found?.state === "ok" ? found.name : "");
  useEffect(() => { if (name) document.title = name; }, [name]);
  // Mijoz do'konni ilova qilib o'rnatsa, do'konning o'z nomi va logotipi chiqsin: brauzer buni faqat <head> ichidan oladi.
  useEffect(() => {
    if (!name) return;
    const link = document.head.querySelector<HTMLLinkElement>("link[rel=manifest]") ?? document.head.appendChild(Object.assign(document.createElement("link"), { rel: "manifest" }));
    link.href = `/s/${params.slug}/manifest.json`;
  }, [name, params.slug]);

  if (site) {
    return (
      <div className="min-h-screen" style={{ background: site.style.page ?? "#ffffff" }}>
        <ShopProvider site={site} slug={params.slug} local={local && !(own && content?.online)}><Storefront live site={site} /></ShopProvider>
        <p className="sr-only">{name}</p>
        {mine || (own && card) ? <AppBack /> : null}
      </div>
    );
  }
  if (!found) return <div className="grid min-h-screen place-items-center bg-white text-[17px] text-body">Sayt ochilmoqda...</div>;
  return (
    <div className="grid min-h-screen place-items-center bg-[#f4f7fe] px-6 text-center text-ink">
      <div>
        <h1 className="text-[30px] font-bold tracking-[-0.03em]">{found.state === "error" ? "Sayt hozir ochilmadi" : "Bu manzilda sayt yo'q"}</h1>
        <p className="mx-auto mt-2 max-w-[420px] text-[17px] leading-relaxed text-body">{found.state === "error" ? "Internetni tekshirib, sahifani yangilang." : "Manzil noto'g'ri yozilgan yoki egasi saytni hali hammaga ochmagan."}</p>
        <Link href="/" className="mt-6 inline-flex h-[50px] items-center rounded-[13px] bg-primary px-7 text-[17px] font-semibold text-white">Sayt Studio</Link>
      </div>
    </div>
  );
}
