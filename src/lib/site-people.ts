import type { SitePeople } from "@/lib/data/types";

/**
 * Doctors, before/after photos and patient reviews on a drawn design (stomatologiya and other clinics).
 * The blocks borrow the design's own heading font, text colour and button colour, so they read as part of the page.
 * Only what the owner entered in the cabinet is shown; a block with no entries is not drawn at all.
 */

export const PEOPLE_CSS = `
.dz-root .pp{box-sizing:border-box;padding:72px 56px;font-family:var(--pp-font);color:var(--pp-ink)}
.dz-root .pp *{box-sizing:border-box}
.dz-root .pp-in{max-width:1120px;margin:0 auto}
.dz-root .pp-h{margin:0 0 6px;font-family:var(--pp-head);font-weight:var(--pp-head-w);font-size:clamp(28px,3.4cqi,42px);line-height:1.12;letter-spacing:-0.01em;color:var(--pp-head-c)}
.dz-root .pp-sub{margin:0 0 28px;font-size:16px;opacity:.75}
.dz-root .pp-grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(230px,270px))}
.dz-root .pp-card{border-radius:18px;background:var(--pp-card);border:1px solid var(--pp-line);overflow:hidden}
.dz-root .pp+.pp{padding-top:8px}
.dz-root .pp-doc img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
.dz-root .pp-face{display:grid;place-items:center;width:84px;height:84px;margin:20px 16px 0;border-radius:50%;font-family:var(--pp-head);font-size:34px;color:var(--pp-accent);background:var(--pp-soft)}
.dz-root .pp-doc div{padding:14px 16px 18px}
.dz-root .pp-name{margin:0;font-weight:700;font-size:18px;line-height:1.3}
.dz-root .pp-job{margin:4px 0 0;font-size:15px;opacity:.78}
.dz-root .pp-tag{display:inline-block;margin-top:10px;padding:4px 10px;border-radius:999px;font-size:13.5px;font-weight:600;color:var(--pp-accent);background:var(--pp-soft)}
.dz-root .pp-cases{display:grid;gap:22px;grid-template-columns:repeat(auto-fill,minmax(320px,1fr))}
.dz-root .pp-pair{display:grid;grid-template-columns:1fr 1fr;gap:2px}
.dz-root .pp-pair figure{position:relative;margin:0}
.dz-root .pp-pair img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover}
.dz-root .pp-pair figcaption{position:absolute;left:10px;top:10px;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:700;background:rgba(255,255,255,.92);color:#111}
.dz-root .pp-pair figure+figure figcaption{background:var(--pp-accent);color:var(--pp-on)}
.dz-root .pp-cap{margin:0;padding:12px 16px 14px;font-weight:600;font-size:15.5px}
.dz-root .pp-quotes{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
.dz-root .pp-quote{padding:22px 22px 20px}
.dz-root .pp-mark{display:block;height:28px;font-family:Georgia,serif;font-size:56px;line-height:1;color:var(--pp-accent)}
.dz-root .pp-quote p{margin:10px 0 14px;font-size:16px;line-height:1.6}
.dz-root .pp-quote b{font-size:15px}
@container (max-width: 860px){
  .dz-root .pp{padding:44px 20px}
  .dz-root .pp-h{font-size:27px}
  .dz-root .pp-sub{margin-bottom:20px;font-size:15px}
  .dz-root .pp+.pp{padding-top:4px}
  .dz-root .pp-grid{grid-template-columns:1fr 1fr;gap:12px}
  .dz-root .pp-face{width:64px;height:64px;margin:14px 12px 0;font-size:26px}
  .dz-root .pp-doc div{padding:10px 12px 14px}
  .dz-root .pp-name{font-size:16px}
  .dz-root .pp-job{font-size:14px}
  .dz-root .pp-cases,.dz-root .pp-quotes{grid-template-columns:1fr}
}
`;

const SOLID = (value: string) => {
  const match = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/.exec(value);
  if (!match) return null;
  const [r, g, b, a = "1"] = match.slice(1).map((part) => part ?? "1");
  return { r: Number(r), g: Number(g), b: Number(b), a: Number(a) };
};
const light = (c: { r: number; g: number; b: number }) => (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
const colourful = (c: { r: number; g: number; b: number }) => Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b) > 40;

/** The design's own look: the first heading's font and colour, and the colour of its main buttons. */
function lookOf(page: HTMLElement, fallback: string, background: string) {
  const heading = page.querySelector("h2") ?? page.querySelector("h1");
  // Matn rangi va shrifti butun sahifaniki (birinchi paragraf ko'pincha rangli kichik sarlavha bo'ladi).
  const body = (page.firstElementChild as HTMLElement | null) ?? page.querySelector("p");
  const head = heading ? getComputedStyle(heading) : null;
  let accent = "";
  for (const el of Array.from(page.querySelectorAll<HTMLElement>("a, button, [data-a]")).slice(0, 80)) {
    const colour = SOLID(getComputedStyle(el).backgroundColor);
    if (colour && colour.a > 0.8 && colourful(colour) && light(colour) < 0.8) { accent = `rgb(${colour.r}, ${colour.g}, ${colour.b})`; break; }
  }
  const bg = SOLID(background.startsWith("#") ? `rgb(${parseInt(background.slice(1, 3), 16)}, ${parseInt(background.slice(3, 5), 16)}, ${parseInt(background.slice(5, 7), 16)})` : background);
  const dark = bg ? light(bg) < 0.4 : false;
  const accentColour = SOLID(accent) ?? { r: 0, g: 96, b: 255 };
  return {
    "--pp-font": (body && getComputedStyle(body).fontFamily) || "inherit",
    "--pp-head": head?.fontFamily || "inherit",
    "--pp-head-w": head?.fontWeight || "700",
    "--pp-head-c": head?.color || "inherit",
    "--pp-ink": (body && getComputedStyle(body).color) || (dark ? "#f2efe9" : "#15202b"),
    "--pp-accent": accent || fallback,
    "--pp-on": light(accentColour) > 0.6 ? "#111" : "#fff",
    "--pp-soft": `color-mix(in srgb, ${accent || fallback} ${dark ? 22 : 10}%, transparent)`,
    "--pp-card": dark ? "rgba(255,255,255,.05)" : "#ffffff",
    "--pp-line": dark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.08)",
  };
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function block(title: string, sub: string, body: HTMLElement) {
  const section = el("section", "pp");
  section.setAttribute("data-pp", "");
  const inner = el("div", "pp-in");
  inner.append(el("h2", "pp-h", title), el("p", "pp-sub", sub), body);
  section.append(inner);
  return section;
}

/** Where the blocks go: before the address / working hours part of the page, else before the footer, else at the end. */
function spot(page: HTMLElement) {
  const sections = Array.from(page.querySelectorAll("section")).filter((one) => !one.parentElement?.closest("section"));
  const place = sections.find((one) => /manzil|qanday boriladi|topish|ish vaqti|bizni toping|aloqa/i.test(one.querySelector("h1, h2, h3")?.textContent ?? ""));
  return place ?? page.querySelector("footer");
}

/** Draws the owner's doctors, before/after photos and reviews into one page of a design (computer or phone). */
export function addPeople(page: HTMLElement, people: SitePeople | undefined, fallback: string, background: string) {
  page.querySelectorAll("[data-pp]").forEach((old) => old.remove());
  if (!people || (!people.doctors.length && !people.cases.length && !people.reviews.length)) return;
  const parts: HTMLElement[] = [];
  if (people.doctors.length) {
    const grid = el("div", "pp-grid");
    for (const one of people.doctors) {
      const card = el("article", "pp-card pp-doc");
      if (one.photo) { const img = el("img"); img.src = one.photo; img.alt = one.name; img.loading = "lazy"; card.append(img); }
      else card.append(el("span", "pp-face", one.name.replace(/^dr\.?\s*/i, "").trim().slice(0, 1).toUpperCase()));
      const text = el("div");
      text.append(el("h3", "pp-name", one.name));
      if (one.job) text.append(el("p", "pp-job", one.job));
      if (one.years) text.append(el("span", "pp-tag", `${one.years} yillik tajriba`));
      card.append(text);
      grid.append(card);
    }
    parts.push(block("Shifokorlarimiz", "Sizni qabul qiladigan mutaxassislar", grid));
  }
  if (people.cases.length) {
    const grid = el("div", "pp-cases");
    for (const one of people.cases) {
      const card = el("article", "pp-card");
      const pair = el("div", "pp-pair");
      for (const [src, label] of [[one.before, "Oldin"], [one.after, "Keyin"]] as const) {
        const figure = el("figure");
        const img = el("img");
        img.src = src;
        img.alt = `${one.title || "Davolash"}: ${label.toLowerCase()}`;
        img.loading = "lazy";
        figure.append(img, el("figcaption", undefined, label));
        pair.append(figure);
      }
      card.append(pair);
      if (one.title) card.append(el("p", "pp-cap", one.title));
      grid.append(card);
    }
    parts.push(block("Oldin va keyin", "Bemorlarimizning davolashdan oldingi va keyingi rasmlari", grid));
  }
  if (people.reviews.length) {
    const grid = el("div", "pp-quotes");
    for (const one of people.reviews) {
      const card = el("figure", "pp-card pp-quote");
      card.style.margin = "0";
      card.append(el("span", "pp-mark", "“"), el("p", undefined, one.text), el("b", undefined, one.name));
      grid.append(card);
    }
    parts.push(block("Bemorlar fikri", "Bemorlarimiz o'zlari aytgan so'zlar", grid));
  }
  const look = lookOf(page, fallback, background);
  const before = spot(page);
  for (const part of parts) {
    for (const [key, value] of Object.entries(look)) part.style.setProperty(key, value);
    if (before?.parentElement) before.parentElement.insertBefore(part, before);
    else (page.firstElementChild ?? page).append(part);
  }
}
