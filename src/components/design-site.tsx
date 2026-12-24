"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { useShop } from "./shop";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { cleanPhone } from "@/lib/phone";
import { bindDesign, factsOf, type Facts } from "@/lib/design-bind";
import { runScene } from "@/lib/design-scene";
import { PEOPLE_CSS, addPeople } from "@/lib/site-people";

/**
 * The ready designs (8 directions x 5, perfume has a sixth): each is a drawn page for a computer and one for a phone,
 * kept in /public/designs/<id>.json. The owner's facts are put into the marked places; everything
 * the sample business made up (names, prices, ratings, reviews) was taken out when the files were made.
 */

type Design = { id: string; fonts: string[]; css: string; bg: string; d: string; m: string };
type Site = { sections: Section[]; style: SiteStyle; products: Product[] };

const cache = new Map<string, Promise<Design | null>>();
export function loadDesign(id: string) {
  if (!cache.has(id)) {
    cache.set(id, fetch(`/designs/${id}.json`).then((answer) => (answer.ok ? answer.json() : null), () => null));
  }
  return cache.get(id)!;
}

/** Fonts of a design go into the page head once. */
function useFonts(urls: string[]) {
  useEffect(() => {
    for (const url of urls) {
      if (document.head.querySelector(`link[data-dz-font="${CSS.escape(url)}"]`)) continue;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      link.dataset.dzFont = url;
      document.head.appendChild(link);
    }
  }, [urls]);
}

const RESET = `
.dz-root{container-type:inline-size;width:100%;letter-spacing:normal;font-feature-settings:normal;line-height:normal;text-align:left;color:#111}
.dz-root :where(*:not(svg):not(svg *)){all:revert}
.dz-root :where(svg){display:inline;vertical-align:baseline;max-width:none}
.dz-root :where(img){max-width:100%}
.dz-root [data-a]{cursor:pointer}
.dz-root [data-a="cat"][data-on="1"]{outline:2px solid currentColor;outline-offset:2px}
.dz-edit [data-t]{cursor:text;outline-offset:3px}
.dz-edit [data-t]:hover{outline:1.5px dashed rgba(0,96,255,.7)}
.dz-edit [data-t]:focus{outline:2px solid #0060ff}
.dz-edit [data-off]{opacity:.28;text-decoration:line-through}
.dz-root [data-r="img"],.dz-root [data-hero="img"],.dz-root [data-slot]{background-color:rgba(0,0,0,.06)}
/* On a wide monitor the picture is cropped from below, so a face or a product stays whole. */
@media (min-width:1700px){.dz-root [data-hero="img"]{background-position:center 18%!important}.dz-root [data-hero="img"] img,.dz-root img[data-hero="img"]{object-position:center 18%!important}}
.dz-stomatologiya-c3 [data-hero="img"]{box-shadow:inset 0 0 0 2000px rgba(12,11,10,.58)}
.dz-root [data-contact]{padding:64px 40px;width:100%;max-width:1280px;margin:0 auto;box-sizing:border-box}
.dz-root [data-contact] h2{margin:0 0 28px;font-size:36px;line-height:1.1;font-weight:600}
.dz-root [data-contact] > div{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:26px 32px}
.dz-root [data-contact] small{display:block;margin-bottom:6px;font-size:14px;opacity:.72}
.dz-root [data-contact] b{display:block;font-size:18px;line-height:1.35;font-weight:600;overflow-wrap:anywhere}
.dz-root [data-contact] a{color:inherit;text-decoration:none}
.dz-m [data-contact]{padding:36px 20px}
.dz-m [data-contact] h2{font-size:26px;margin-bottom:20px}
.dz-m{display:none}
@container (max-width: 860px){.dz-d{display:none}.dz-m{display:block}}
`;

/** One of the 40 designs filled with the site's own data. */
export function DesignSite({ design, site, live, onText }: { design: string; site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  const texts = site.style.texts;
  const [data, setData] = useState<Design | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    loadDesign(design).then((found) => {
      if (!alive) return;
      if (found) setData(found);
      else setFailed(true);
    });
    return () => { alive = false; };
  }, [design]);
  useFonts(useMemo(() => data?.fonts ?? [], [data]));
  const facts = useMemo(() => factsOf(site), [site]);
  const html = useMemo(() => (data && typeof window !== "undefined" ? { d: bindDesign(data.d, facts, texts ?? {}, editing), m: bindDesign(data.m, facts, texts ?? {}, editing) } : null), [data, facts, texts, editing]);
  const box = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const pageOf = () => Array.from(box.current?.querySelectorAll<HTMLElement>(".dz-d, .dz-m") ?? []).find((one) => one.offsetParent !== null || one.offsetHeight > 0);
  const fromMenu = (cat: string | null) => {
    setMenu(false);
    const page = pageOf();
    if (cat === null) { (page?.querySelector("[data-contact]") ?? page?.querySelector("footer"))?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    // the goods of one department; designs without the chips hide the others themselves
    const items = Array.from(page?.querySelectorAll<HTMLElement>("[data-pid][data-cat]") ?? []);
    const chip = Array.from(page?.querySelectorAll<HTMLElement>("[data-a='cat']") ?? []).find((one) => one.getAttribute("data-cat") === cat);
    chip?.click();
    items.forEach((item) => { item.style.display = !cat || item.getAttribute("data-cat") === cat ? "" : "none"; });
    page?.querySelector("[data-list-ready]")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // A last row with one or two cards keeps the width of the rows above instead of stretching across the page.
  useEffect(() => {
    const root = box.current;
    if (!root || !html) return;
    const even = () => root.querySelectorAll<HTMLElement>("[data-list-ready]").forEach((list) => {
      const cards = Array.from(list.querySelectorAll<HTMLElement>(":scope > [data-pid]")).filter((one) => one.style.display !== "none");
      cards.forEach((one) => { one.style.maxWidth = ""; });
      // goods drawn for a row of two do not get squeezed when there are more of them
      if (cards.length > 2 && cards[0].offsetWidth && cards[0].offsetWidth < 110 && list.style.display === "flex") {
        list.style.flexWrap = "wrap";
        cards.forEach((one) => { one.style.flex = "1 1 140px"; });
      }
      const width = cards[0]?.offsetWidth ?? 0;
      if (width && cards.some((one) => one.offsetWidth > width * 1.15)) cards.forEach((one) => { one.style.maxWidth = `${width}px`; });
    });
    const watch = new ResizeObserver(even);
    watch.observe(root);
    return () => watch.disconnect();
  }, [html]);

  // In the editor every drawn text can be typed over; an empty text hides it on the site.
  useEffect(() => {
    const root = box.current;
    if (!root || !editing || !html) return;
    root.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
      el.contentEditable = "true";
      el.spellcheck = false;
    });
    const done = (event: FocusEvent) => {
      const el = (event.target as Element).closest?.("[data-t]");
      if (!el) return;
      onText?.(el.getAttribute("data-t")!, (el.textContent ?? "").replace(/\s+/g, " ").trim());
    };
    root.addEventListener("focusout", done);
    return () => root.removeEventListener("focusout", done);
  }, [editing, html, onText]);

  // Shifokorlar, oldin/keyin va bemorlar fikri: egasi kabinetda yozganlari dizaynning o'z uslubida qo'shiladi.
  const people = site.style.people;
  useEffect(() => {
    const root = box.current;
    if (!root || !html || !data) return;
    root.querySelectorAll<HTMLElement>(".dz-d, .dz-m").forEach((page) => addPeople(page, people, site.style.primary || "#0060FF", data.bg));
  }, [html, data, people, site.style.primary]);

  useEffect(() => {
    const pages = html ? Array.from(box.current?.querySelectorAll<HTMLElement>(".dz-d, .dz-m") ?? []).filter((page) => page.querySelector("[data-cut],[data-scene]")) : [];
    const stops = pages.map((page) => runScene(page, Boolean(live) && !editing));
    return () => stops.forEach((stop) => stop());
  }, [html, live, editing]);

  const onClick = (event: React.MouseEvent) => {
    if (editing) { if ((event.target as Element).closest("[data-t]")) event.stopPropagation(); event.preventDefault(); return; }
    const target = (event.target as Element).closest("[data-a]") as HTMLElement | null;
    if (!target) return;
    const act = target.getAttribute("data-a");
    if (act === "link") return;
    event.preventDefault();
    if (!live) return;
    const page = target.closest(".dz-d, .dz-m");
    if (act === "cat") {
      const cat = target.getAttribute("data-cat") ?? "";
      const block = target.closest("section") ?? page;
      const items = Array.from(block?.querySelectorAll<HTMLElement>("[data-pid][data-cat]") ?? []);
      // keep each card at its drawn width, so one card left alone does not stretch across the row
      items.forEach((item) => { if (!item.style.maxWidth && item.offsetWidth) item.style.maxWidth = `${item.offsetWidth}px`; });
      items.forEach((item) => { item.style.display = !cat || item.getAttribute("data-cat") === cat ? "" : "none"; });
      const row = target.parentElement;
      row?.querySelectorAll<HTMLElement>("[data-a='cat']").forEach((chip) => {
        chip.setAttribute("data-on", chip === target ? "1" : "");
        const look = row.getAttribute(chip === target ? "data-s-on" : "data-s-off");
        if (look !== null) chip.setAttribute("style", look);
      });
      return;
    }
    if (act === "menu") { setMenu(true); return; }
    if (act === "dept") { fromMenu(target.getAttribute("data-cat") ?? ""); return; }
    if (act === "pick") {
      const row = target.parentElement!;
      Array.from(row.children).filter((one) => one.getAttribute("data-a") === "pick").forEach((one) => {
        one.toggleAttribute("data-on", one === target);
        one.setAttribute("style", row.getAttribute(one === target ? "data-s-on" : "data-s-off") ?? "");
      });
      return;
    }
    if (act === "tile") {
      const cat = target.getAttribute("data-cat");
      const chip = Array.from(page?.querySelectorAll<HTMLElement>("[data-a='cat']") ?? []).find((one) => one.getAttribute("data-cat") === cat);
      chip?.click();
      (chip ?? page?.querySelector("[data-list-ready]"))?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (act === "scent") {
      const input = page?.querySelector<HTMLInputElement>("input[data-search]");
      const family = target.getAttribute("data-scent") ?? "";
      page?.querySelectorAll<HTMLElement>("[data-a='cat'][data-cat='']").forEach((chip) => chip.click());
      if (input) input.value = "";
      page?.querySelectorAll<HTMLElement>("[data-q]").forEach((item) => { item.style.display = (item.getAttribute("data-scents") ?? "").split(" ").includes(family) ? "" : "none"; });
      page?.querySelector("[data-list-ready]")?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (act === "find") { page?.querySelector("[data-list-ready]")?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (act === "contact") { (page?.querySelector("[data-contact]") ?? page?.querySelector("footer"))?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (act === "add") {
      if (!shop) return;
      const id = target.getAttribute("data-pid") ?? target.closest("[data-pid]")?.getAttribute("data-pid");
      const product = facts.products.find((one) => one.id === id);
      if (product) shop.add(product);
      return;
    }
    if (act === "cart") { shop?.openCart(); return; }
    if (act === "list") {
      const form = target.closest("form, section");
      const inputs = form ? Array.from(form.querySelectorAll<HTMLInputElement>("input[type='tel'], input[type='text'], input:not([type])")) : [];
      const phoneInput = inputs.find((input) => input.type === "tel" || /tel|raqam|\+998/i.test(input.placeholder + input.name));
      if (shop && phoneInput && !cleanPhone(phoneInput.value)) {
        // the form is here: say what is missing instead of leading away from it
        const hint = form!.querySelector<HTMLElement>("[data-form-hint]") ?? phoneInput.insertAdjacentElement("afterend", document.createElement("small")) as HTMLElement;
        hint.setAttribute("data-form-hint", "");
        hint.setAttribute("role", "alert");
        hint.style.cssText = "display:block;margin-top:6px;font-size:14px;font-weight:600";
        hint.textContent = "Telefon raqamingizni to'liq yozing: +998 90 123 45 67";
        phoneInput.focus();
        return;
      }
      if (shop && phoneInput) {
        form!.querySelector("[data-form-hint]")?.remove();
        const nameInput = inputs.find((input) => input !== phoneInput);
        const picked = form ? Array.from(form.querySelectorAll<HTMLSelectElement>("select")).map((select) => select.value).concat(Array.from((form.closest("section") ?? form).querySelectorAll("[data-a='pick'][data-on]")).map((one) => (one.textContent ?? "").replace(/(\D)(\d)/, "$1 $2").trim())).filter(Boolean).join(", ") : "";
        void shop.send({ customer: nameInput?.value.trim() || "Mijoz", phone: phoneInput.value, call: true, ...(picked ? { note: picked } : {}) }).then((result) => {
          if (result.ok) { target.textContent = "Yuborildi ✓"; phoneInput.value = ""; if (nameInput) nameInput.value = ""; }
          else { target.textContent = result.text; }
        });
        return;
      }
      const list = page?.querySelector("[data-list-ready]");
      if (list) list.scrollIntoView({ behavior: "smooth", block: "center" });
      else page?.querySelector("footer")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  /** The search box of a design: goods whose name, brand, category or tag has the typed words stay. */
  const search = (input: HTMLInputElement, go: boolean) => {
    const page = input.closest(".dz-d, .dz-m");
    const list = page?.querySelector<HTMLElement>("[data-list-ready][data-list-all]") ?? page?.querySelector<HTMLElement>("[data-list-ready]");
    if (!live || !page || !list) return;
    // a chosen category would hide matches, so typing goes back to all goods
    page.querySelectorAll<HTMLElement>("[data-a='cat'][data-cat='']").forEach((chip) => chip.click());
    const words = input.value.toLowerCase().replace(/['‘’ʻʼ`]/g, "").split(/\s+/).filter(Boolean);
    let left = 0;
    page.querySelectorAll<HTMLElement>("[data-q]").forEach((item) => {
      const hit = words.every((word) => item.getAttribute("data-q")!.includes(word));
      item.style.display = hit ? "" : "none";
      if (hit) left += 1;
    });
    let none = page.querySelector<HTMLElement>("[data-none]");
    if (!none) {
      none = document.createElement("p");
      none.setAttribute("data-none", "");
      none.style.cssText = "margin:0;padding:24px 20px;text-align:center;font-size:17px;width:100%";
      none.textContent = "Bunday nom topilmadi. Boshqa so'z bilan qidirib ko'ring.";
      list.insertAdjacentElement("afterend", none);
    }
    none.hidden = left > 0;
    if (go) (list.closest("section") ?? list).scrollIntoView({ behavior: "smooth", block: "start" });
  };
  /** "Enter" (the phone keyboard's send key) in a drawn form presses its button. */
  const sendForm = (event: React.KeyboardEvent) => {
    const input = event.target as HTMLInputElement;
    if (editing || input.tagName !== "INPUT" || input.matches("[data-search]")) return;
    const form = input.closest("form") ?? input.closest("section");
    if (!form?.querySelector("input[type='tel'],input[placeholder*='+998']")) return;
    event.preventDefault();
    Array.from(form.querySelectorAll<HTMLElement>("button[data-a='list'], a[data-a='list']")).pop()?.click();
  };
  const inputOf = (event: React.SyntheticEvent) => (event.target as Element).closest<HTMLInputElement>("input[data-search]");

  if (failed) return null;
  if (!data || !html) return <div className="grid min-h-[60vh] place-items-center text-[15px] text-body">Sayt ochilmoqda...</div>;
  return (
    <>
    <div ref={box} className={`dz-root dz-${data.id}${editing ? " dz-edit" : ""}`} style={{ background: data.bg }} onClick={onClick} onSubmit={(event) => event.preventDefault()} onInput={(event) => { const input = inputOf(event); if (input) search(input, false); }} onKeyDown={(event) => { if (event.key === "Enter") sendForm(event); const input = event.key === "Enter" ? inputOf(event) : null; if (input) { search(input, true); input.blur(); } }}>
      <style>{RESET + PEOPLE_CSS + data.css}</style>
      <div className={`dz-d dz-${data.id}-d`} dangerouslySetInnerHTML={{ __html: html.d }} />
      <div className={`dz-m dz-${data.id}-m`} dangerouslySetInnerHTML={{ __html: html.m }} />
    </div>
      {menu ? <SiteMenu facts={facts} onClose={() => setMenu(false)} onPick={fromMenu} onCart={shop ? shop.openCart : null} />  : null}
    </>
  );
}

/** A design page drawn at computer width and shrunk to the editor's column, so "Kompyuter" shows the computer layout. */
export function FitWidth({ width, children }: { width: number; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useEffect(() => {
    const box = host.current;
    if (!box) return;
    const watch = new ResizeObserver(() => setRoom(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  const zoom = room && room < width ? room / width : 1;
  return <div ref={host}><div style={{ width: room && room < width ? width : undefined, zoom }}>{children}</div></div>;
}

/** The phone page's menu: departments of the owner's goods, the basket and contacts. */
function SiteMenu({ facts, onClose, onPick, onCart }: { facts: Facts; onClose: () => void; onPick: (category: string | null) => void; onCart: (() => void) | null }) {
  const cats = [...new Set(facts.products.map((product) => product.category).filter(Boolean))];
  const row = "flex min-h-[54px] w-full items-center border-b border-[#e6eaf2] text-left text-[19px] font-semibold";
  return (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0b1020]/55" onClick={() => onClose()}>
          <nav role="dialog" aria-modal="true" aria-label="Menyu" onClick={(event) => event.stopPropagation()} className="flex h-full w-full max-w-[340px] flex-col overflow-y-auto bg-white px-6 pb-8 pt-4 text-[#14161f] shadow-2xl">
            <div className="mb-3 flex items-center justify-between gap-3"><b className="truncate text-[21px]">{facts.name}</b><button type="button" autoFocus aria-label="Yopish" onClick={() => onClose()} className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f1f3f8]"><X className="size-5" /></button></div>
            <button type="button" className={row} onClick={() => onPick("")}>{facts.service ? "Barcha xizmatlar" : "Barcha mahsulotlar"}</button>
            {cats.length > 1 ? cats.map((cat) => <button key={cat} type="button" className={`${row} pl-4 font-medium`} onClick={() => onPick(cat)}>{cat}</button>) : null}
            {!facts.service && onCart ? <button type="button" className={row} onClick={() => { onClose(); onCart(); }}>Savat</button> : null}
            <button type="button" className={row} onClick={() => onPick(null)}>Aloqa</button>
            {facts.tel ? <a href={`tel:${facts.tel}`} className="mt-6 flex h-[54px] items-center justify-center rounded-[14px] bg-[#14161f] text-[18px] font-semibold text-white">{facts.phone}</a> : null}
          </nav>
        </div>
  );
}
