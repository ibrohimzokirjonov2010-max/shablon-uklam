"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";
import type { AppState, Product } from "@/lib/data/types";
import { deviceStore } from "@/lib/device";
import { digest, newToken, seenAt } from "@/lib/owner-copy";
import { nicheOf, useWizard } from "@/lib/wizard";

/** Tells the server who this owner is, how far they came and what they changed, so nothing is lost and the team can help. */
const me = deviceStore<{ key: string; draft: string; day: string; site: string; niche: string; name: string }>("saytstudio-men-v1", { key: "", draft: "", day: "", site: "", niche: "", name: "" });
type Event = { kind: string; text: string };
type Look = { site: string; at?: number; products: Product[]; promos: string; design: string; niche: string; name: string };
const OUT = /^\/(admin|s|m|b|screens|ui-kit|ovoz)(\/|$)/;
const som = (value: number) => `${value.toLocaleString("ru-RU").replace(/[\u00a0\u202f]/g, " ")} so'm`;

function changes(before: Look, now: Look): Event[] {
  const list: Event[] = [];
  if (now.niche && now.niche !== before.niche) list.push({ kind: "yonalish", text: nicheOf(now.niche as never).title });
  if (now.name && now.name !== before.name) list.push({ kind: "nom", text: now.name });
  if (now.site !== before.site) return now.site ? [...list, { kind: "sayt", text: now.name }] : list;
  // Boshqa qurilmadan kelgan yoki hozirgina chiqarilgan nusxa egasining yangi amali emas.
  if (!now.site || now.at !== before.at) return list;
  const say = (kind: string, names: string[], word: string) => { if (names.length > 4) list.push({ kind, text: `${names.length} ta ${word}` }); else for (const text of names) list.push({ kind, text }); };
  const old = new Map(before.products.map((one) => [one.id, one]));
  const next = new Map(now.products.map((one) => [one.id, one]));
  say("mahsulot", now.products.filter((one) => !old.has(one.id)).map((one) => one.name), "yangi");
  say("ochirdi", before.products.filter((one) => !next.has(one.id)).map((one) => one.name), "o'chirildi");
  say("narx", now.products.filter((one) => old.has(one.id) && old.get(one.id)!.price !== one.price).map((one) => `${one.name}: ${som(old.get(one.id)!.price)} → ${som(one.price)}`), "narx o'zgardi");
  if (now.promos !== before.promos) list.push({ kind: "aksiya", text: "" });
  if (now.design !== before.design) list.push({ kind: "dizayn", text: "" });
  return list;
}

const lookOf = (app: AppState, niche: string, name: string): Look => ({ site: app.own ? app.activeSiteId : "", at: app.token ? seenAt(app.token) : undefined, products: app.products, promos: digest(app.promos), design: digest([app.sections, app.style]), niche, name });

export function Track() {
  const app = useApp();
  const wiz = useWizard();
  const path = usePathname();
  const queue = useRef<Event[]>([]);
  const last = useRef<Look | null>(null);
  const name = app.account.name === SAMPLE_OWNER ? "" : app.account.name;
  const known = Boolean(app.account.phone || app.account.email || wiz.niche || app.own);
  const off = OUT.test(path) || !known;
  const now = useRef({ app, wiz, name });
  useEffect(() => { now.current = { app, wiz, name }; });

  useEffect(() => {
    if (off) return;
    // Birinchi qarash faqat eslab qolinadi: eski ma'lumot yangi amal bo'lib yozilmaydi. Sayt va nom esa oldingi safardan eslanadi.
    if (!last.current) {
      const kept = me.read();
      const old = !kept.key && now.current.app.published;
      last.current = { ...lookOf(now.current.app, "", ""), ...(old ? { niche: now.current.wiz.niche ?? "", name: now.current.wiz.name.trim() } : { site: kept.site, niche: kept.niche, name: kept.name }) };
    }
    const timer = window.setTimeout(async () => {
      const { app: at, wiz: answers, name: person } = now.current;
      const look = lookOf(at, answers.niche ?? "", answers.name.trim());
      const events = [...queue.current, ...changes(last.current!, look)];
      last.current = look;
      const today = new Date().toDateString();
      const kept = me.read();
      const key = kept.key || newToken();
      if (at.own && path.startsWith("/kabinet") && kept.day !== today) events.push({ kind: "kirdi", text: "" });
      const card = at.own ? at.sites.find((one) => one.id === at.activeSiteId) : undefined;
      const draft = card && !at.published ? { name: card.name, slug: at.slug, niche: card.niche, template: card.template, sections: at.sections, style: at.style, products: at.products } : null;
      const sum = draft ? digest(draft) : card ? "yo'q" : kept.draft;
      const savol = path === "/boshlash" ? new URLSearchParams(window.location.search).get("savol") ?? "yonalish" : "";
      const body = {
        key, name: person, phone: at.account.phone || answers.phone, niche: answers.niche ?? "", business: answers.name.trim() || card?.name || "",
        step: at.own ? (at.published ? "chiqdi" : "tayyor") : savol,
        ...(sum !== kept.draft ? { draft } : {}), ...(at.online && at.token ? { site: { slug: at.slug, token: at.token } } : {}), events,
      };
      queue.current = events;
      const response = await fetch("/api/iz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
      // Yetib bormagan amallar keyingi safar qayta yuboriladi.
      if (response && response.status !== 429 && response.status < 500) queue.current = queue.current.filter((one) => !events.includes(one));
      else queue.current = queue.current.slice(-40);
      me.write({ key, draft: response?.ok ? sum : kept.draft, day: response?.ok && at.own && path.startsWith("/kabinet") ? today : kept.day, site: look.site || kept.site, niche: look.niche || kept.niche, name: look.name || kept.name });
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [off, path, wiz, app.account, app.sites, app.activeSiteId, app.products, app.promos, app.sections, app.style, app.published, app.online]);
  return null;
}
