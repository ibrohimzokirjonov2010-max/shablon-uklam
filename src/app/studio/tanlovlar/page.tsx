"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  Copy,
  ExternalLink,
  EyeOff,
  Flame,
  Gift,
  Heart,
  Home,
  Info,
  Layers,
  MoreHorizontal,
  Phone,
  Search,
  Send,
  Settings2,
  Shirt,
  ShoppingBag,
  Star,
  Store,
  Tag,
  Trash2,
  Truck,
  Watch,
  Percent,
  Package,
  Sparkles,
  BadgeCheck,
  Headphones,
  MapPin,
} from "lucide-react";
import { EditorTop } from "@/components/editor-shell";
import { StudioWorkspace } from "@/components/studio-workspace";
import { Button, Switch } from "@/components/ui";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const menu = [
  { label: "Sozlash", icon: Settings2 },
  { label: "Nusxa olish", icon: Copy },
  { label: "Yuqoriga ko'chirish", icon: ArrowUp },
  { label: "Pastga ko'chirish", icon: ArrowDown },
  { label: "Saqlangan bo'limlarga qo'shish", icon: Layers },
  { label: "Yashirish", icon: EyeOff },
  { label: "O'chirish", icon: Trash2, danger: true },
];

const iconTabs = ["Savdo", "Yetkazish", "Aloqa", "Ijtimoiy"] as const;
const iconSets: Record<(typeof iconTabs)[number], typeof ShoppingBag[]> = {
  Savdo: [ShoppingBag, Tag, Percent, Gift, Store, Package, Shirt, Watch, Star, Heart, Sparkles, BadgeCheck, Truck, Headphones, MapPin],
  Yetkazish: [Truck, Gift, Store, ShoppingBag, Tag, Shirt],
  Aloqa: [Phone, Send, Info, Home, Star, Heart],
  Ijtimoiy: [Heart, Star, Flame, Send, Gift, ShoppingBag],
};

const pages = [
  { icon: Home, label: "Bosh sahifa" },
  { icon: ShoppingBag, label: "Katalog" },
  { icon: Info, label: "Biz haqimizda" },
  { icon: Star, label: "Aksiyalar" },
  { icon: Phone, label: "Aloqa" },
  { icon: Info, label: "Savol-javob (FAQ)" },
];

const linkTabs = [
  { id: "Sahifa", icon: Home },
  { id: "Bo'lim", icon: Layers },
  { id: "Tashqi havola", icon: ExternalLink },
  { id: "Telefon", icon: Phone },
  { id: "Telegram", icon: Send },
];

function hsvToHex(h: number, s: number, v: number) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const hex = [r, g, b].map((channel) => Math.round((channel + m) * 255).toString(16).padStart(2, "0")).join("");
  return `#${hex}`.toUpperCase();
}

export default function Page() {
  const app = useApp();
  const [iconTab, setIconTab] = useState<(typeof iconTabs)[number]>("Savdo");
  const [icon, setIcon] = useState(0);
  const [linkTab, setLinkTab] = useState("Sahifa");
  const [page, setPage] = useState("Bosh sahifa");
  const [blank, setBlank] = useState(true);
  const [hue, setHue] = useState(216);
  const [sat, setSat] = useState(1);
  const [val, setVal] = useState(1);
  const [alpha, setAlpha] = useState(100);
  const hex = useMemo(() => hsvToHex(hue, sat, val), [hue, sat, val]);
  const icons = iconSets[iconTab];

  return (
    <div className="relative h-screen overflow-hidden bg-[#eef3f8]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="-mt-2 scale-[1.02] blur-[3px]">
          <StudioWorkspace view="hero" />
        </div>
      </div>
      <div className="relative z-10">
        <EditorTop />
      </div>
      <div className="relative z-10 mx-auto max-w-[1500px] px-6 pt-5">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-white text-primary shadow-sm"><Layers className="size-5" /></span>
          <div>
            <h1 className="text-xl font-bold text-ink">Popover va tanlov oynalari (Pickers)</h1>
            <p className="text-sm text-muted">Editorda uchraydigan asosiy ochiluvchi oynalar (popovers) va tanlov oynalari.</p>
          </div>
        </div>
        <div className="grid grid-cols-4 items-start gap-4">
          <Picker n={1} title={'Bo\'lim "..." menyusi'}>
            <div className="mb-2 inline-flex items-center gap-1 rounded-full border border-line bg-white px-1 py-1 text-[11px] shadow-sm">
              <Settings2 className="size-3.5" /> Sozlash
              <Copy className="size-3.5" /> Nusxa
              <EyeOff className="size-3.5" /> Yashirish
              <span className="grid size-6 place-items-center rounded-full bg-primary text-white"><MoreHorizontal className="size-3.5" /></span>
            </div>
            <div className="relative rounded-2xl border border-line bg-white p-1.5 shadow-lg">
              <span className="absolute -top-2 right-8 size-3 rotate-45 border-l border-t border-line bg-white" />
              {menu.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    if (item.label === "Yuqoriga ko'chirish") app.moveSection("hero", -1);
                    if (item.label === "Pastga ko'chirish") app.moveSection("hero", 1);
                    if (item.label === "Yashirish") app.toggleSection("hero");
                    if (item.label === "O'chirish") app.toast("info", "Bo'limni o'chirish tasdig'i");
                    else app.toast("info", item.label);
                  }}
                  className={cn("flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[13px] hover:bg-slate-50", item.danger && "text-danger")}
                >
                  <item.icon className="size-4" /> {item.label}
                </button>
              ))}
            </div>
          </Picker>
          <Picker n={2} title="Ikonka tanlash (Icon picker)">
            <div className="rounded-2xl border border-line bg-white p-3 shadow-lg">
              <span className="relative mb-2 flex h-9 items-center gap-2 rounded-lg border border-line px-2 text-sm text-muted">
                <Search className="size-3.5" /> Ikonka qidirish...
              </span>
              <div className="mb-2 flex gap-1">
                {iconTabs.map((tab) => (
                  <button key={tab} type="button" onClick={() => { setIconTab(tab); setIcon(0); }} className={cn("rounded-lg px-2 py-1 text-[12px] font-medium", iconTab === tab ? "bg-primary text-white" : "bg-slate-100 text-body")}>{tab}</button>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {icons.map((Icon, index) => (
                  <button key={`${iconTab}-${index}`} type="button" onClick={() => setIcon(index)} className={cn("grid h-10 place-items-center rounded-lg border", icon === index ? "border-primary bg-primary-soft text-primary" : "border-line text-ink")}>
                    <Icon className="size-4" />
                  </button>
                ))}
              </div>
            </div>
          </Picker>
          <Picker n={3} title="Havola tanlash (Link picker)">
            <div className="rounded-2xl border border-line bg-white p-3 shadow-lg">
              <div className="mb-2 grid grid-cols-5 gap-1">
                {linkTabs.map((tab) => (
                  <button key={tab.id} type="button" onClick={() => setLinkTab(tab.id)} className={cn("flex flex-col items-center gap-0.5 rounded-lg px-1 py-1 text-[10px]", linkTab === tab.id ? "bg-primary text-white" : "text-muted hover:bg-slate-50")}>
                    <tab.icon className="size-3.5" />
                    {tab.id}
                  </button>
                ))}
              </div>
              <div className="space-y-0.5">
                {pages.map((item) => (
                  <label key={item.label} className="flex items-center gap-2 rounded-lg px-1 py-1.5 text-[13px]">
                    <input type="radio" name="link-page" checked={page === item.label} onChange={() => setPage(item.label)} />
                    <item.icon className="size-3.5 text-muted" />
                    {item.label}
                  </label>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <Switch checked={blank} onChange={setBlank} label="Yangi oynada ochish" />
                <Button size="sm" onClick={() => app.toast("success", `${page} havolasi saqlandi`)}>Saqlash</Button>
              </div>
            </div>
          </Picker>
          <Picker n={4} title="Rang tanlash (Color picker)">
            <div className="rounded-2xl border border-line bg-white p-3 shadow-lg">
              <button
                type="button"
                aria-label="Rang maydoni"
                className="relative h-28 w-full overflow-hidden rounded-lg"
                style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hsvToHex(hue, 1, 1)})` }}
                onClick={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const nextSat = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
                  const nextVal = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height));
                  setSat(nextSat);
                  setVal(nextVal);
                  app.patchStyle({ primary: hsvToHex(hue, nextSat, nextVal) });
                }}
              >
                <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow" style={{ left: `${sat * 100}%`, top: `${(1 - val) * 100}%` }} />
              </button>
              <input aria-label="Tus" type="range" min={0} max={360} value={hue} onChange={(event) => { const next = Number(event.target.value); setHue(next); app.patchStyle({ primary: hsvToHex(next, sat, val) }); }} className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full" style={{ background: "linear-gradient(90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)" }} />
              <div className="mt-2 flex gap-1">
                <span className="grid h-9 w-8 place-items-center rounded-lg border border-line text-xs text-muted">#</span>
                <input className="h-9 w-full rounded-lg border border-line px-2 font-mono text-sm uppercase" value={hex.replace("#", "")} onChange={(event) => { const next = `#${event.target.value.replace("#", "")}`; if (/^#[0-9A-Fa-f]{6}$/.test(next)) app.patchStyle({ primary: next.toUpperCase() }); }} />
                <span className="grid h-9 place-items-center rounded-lg border border-line px-2 text-sm">{alpha}%</span>
              </div>
              <input aria-label="Shaffoflik" type="range" min={0} max={100} value={alpha} onChange={(event) => setAlpha(Number(event.target.value))} className="mt-2 h-2 w-full accent-primary" />
              <div className="mt-2 text-[11px] font-medium text-muted">Sayt ranglari (tema)</div>
              <div className="mt-1 flex gap-1">
                {["#0060FF", "#0F172A", "#64748B", "#E2E8F0", "#F8FAFC"].map((color) => (
                  <button key={color} type="button" aria-label={color} className="size-6 rounded-full border border-line" style={{ background: color }} onClick={() => app.patchStyle({ primary: color })} />
                ))}
                <span className="grid size-6 place-items-center rounded-full border border-dashed border-line text-xs">+</span>
              </div>
              <div className="mt-2 text-[11px] font-medium text-muted">Oxirgi ishlatilgan</div>
              <div className="mt-1 flex gap-1">
                {["#7C3AED", "#0060FF", "#38BDF8", "#86EFAC", "#FDE68A", "#FB923C", "#111827"].map((color) => (
                  <button key={color} type="button" aria-label={color} className="size-5 rounded-full border border-white shadow" style={{ background: color }} onClick={() => app.patchStyle({ primary: color })} />
                ))}
              </div>
            </div>
          </Picker>
        </div>
      </div>
    </div>
  );
}

function Picker({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section>
      <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white px-2 py-1 text-[13px] font-semibold text-ink shadow-sm">
        <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] text-white">{n}</span>
        {title}
      </div>
      {children}
    </section>
  );
}
