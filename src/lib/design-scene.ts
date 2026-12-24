import { cutout } from "@/lib/cutout";

/** What the "Zumrad" design does after it is filled: bottles stand without their background, and the first one turns as the visitor scrolls. */

const srcOf = (el: HTMLElement) => /^url\(["']?(.+?)["']?\)$/.exec(el.style.backgroundImage)?.[1]?.replace(/%22/g, '"') ?? "";
const part = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export function runScene(page: HTMLElement, live: boolean) {
  let alive = true;
  const stops: (() => void)[] = [];
  page.querySelectorAll<HTMLElement>("[data-cut]").forEach((el) => {
    const src = srcOf(el);
    if (src) void cutout(src).then((clean) => {
      if (!alive || !clean) return;
      el.style.backgroundImage = `url("${clean}")`;
      el.style.backgroundSize = "";
      el.style.backgroundPosition = "";
      el.setAttribute("data-clean", "");
    });
  });
  const scene = page.querySelector<HTMLElement>("[data-scene]");
  const pin = scene?.querySelector<HTMLElement>("[data-pin]");
  const src = scene?.getAttribute("data-scene-src");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (scene && pin && src && live && !calm) void cutout(src).then((clean) => {
    if (!alive || !clean) return;
    const bottle = pin.querySelector<HTMLElement>("[data-bottle]")!;
    bottle.style.backgroundImage = `url("${clean}")`;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = scene.getBoundingClientRect();
      if (!box.width) return;
      // Only on the site itself: a small picture of the site in the studio keeps the still drawing.
      const whole = box.width > window.innerWidth * 0.9;
      page.toggleAttribute("data-moving", whole);
      if (!whole) { pin.style.height = ""; scene.style.height = ""; return; }
      const zoom = box.width / scene.offsetWidth || 1;
      const high = window.innerHeight / zoom;
      pin.style.height = `${high}px`;
      scene.style.height = `${high * 2.9}px`;
      const p = part(-box.top / zoom, 0, high * 1.9);
      const phone = scene.offsetWidth < 860;
      const go = ease(part(p, 0.05, 0.42)), rest = ease(part(p, 0.42, 0.78));
      const from = phone ? [50, 73] : [73, 52], to = phone ? [50, 34] : [29, 52];
      const x = from[0] + (50 - from[0]) * go + (to[0] - 50) * rest;
      const y = from[1] + (50 - from[1]) * go + (to[1] - 50) * rest;
      bottle.style.left = `${x}%`;
      bottle.style.top = `${y}%`;
      bottle.style.transform = `translate(-50%,-50%) rotate(${7 + 173 * go + 180 * rest}deg)`;
      const set = (name: string, value: number) => pin.style.setProperty(name, value.toFixed(3));
      set("--out", 1 - part(p, 0.04, 0.2));
      set("--disc", ease(part(p, 0.24, 0.62)));
      const show = part(p, 0.7, 0.84);
      set("--in", show);
      pin.querySelector<HTMLElement>("[data-show]")!.inert = show < 0.5;
      pin.querySelector<HTMLElement>("[data-first]")!.inert = p > 0.18;
      page.toggleAttribute("data-solid", p > 0.4);
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    document.addEventListener("scroll", ask, { capture: true, passive: true });
    const watch = new ResizeObserver(ask);
    watch.observe(page);
    stops.push(() => { document.removeEventListener("scroll", ask, { capture: true }); watch.disconnect(); cancelAnimationFrame(frame); });
  });
  return () => { alive = false; stops.forEach((stop) => stop()); };
}
