"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, BadgePercent, Box, ChevronDown, Clock, Copy, Crown, EyeOff, Flame, Footprints, Gift, Headphones, Heart, Home, Info, Layers, Mail, MapPin, MessageCircle, MoreHorizontal, Package, PackageCheck, Phone, Plane, Plus, Search, Send, Settings, ShoppingBasket, ShoppingCart, Star, Store, Tag, Tags, Ticket, Trash2, Truck, User, Users, Warehouse, Watch } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/brand-icons";
import { EditorTop } from "@/components/editor-shell";
import { BagIcon, HangerIcon, TeeIcon, TelegramIcon, WhatsappIcon } from "@/components/icons";
import { StudioWorkspace } from "@/components/studio-workspace";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

type IconType = React.ComponentType<{ className?: string; strokeWidth?: number }>;

const icons: Record<string, [string, IconType][]> = {
  Savdo: [["sumka", BagIcon], ["savat", ShoppingCart], ["yorliq narx", Tag], ["chegirma yorliq", Tags], ["do'kon", Store], ["sovg'a", Gift], ["xarid sumka", BagIcon], ["quti", Box], ["qatlam", Layers], ["savatcha", ShoppingBasket], ["futbolka kiyim", TeeIcon], ["poyabzal", Footprints], ["soat", Watch], ["ilgich kiyim", HangerIcon], ["toj premium", Crown], ["foiz chegirma", BadgePercent], ["chipta", Ticket], ["yulduz", Star], ["yurak", Heart], ["olov mashhur", Flame]],
  Yetkazish: [["mashina", Truck], ["quti", Package], ["yetkazildi", PackageCheck], ["manzil", MapPin], ["soat vaqt", Clock], ["samolyot", Plane], ["ombor", Warehouse], ["sovg'a", Gift], ["do'kon", Store], ["uy", Home]],
  Aloqa: [["telefon", Phone], ["xat pochta", Mail], ["xabar", MessageCircle], ["manzil", MapPin], ["yordam quloqchin", Headphones], ["soat", Clock], ["odam", User], ["jamoa", Users], ["yuborish", Send], ["ma'lumot", Info]],
  Ijtimoiy: [["telegram", TelegramIcon], ["instagram", InstagramIcon], ["whatsapp", WhatsappIcon], ["facebook", FacebookIcon], ["youtube", YoutubeIcon], ["yurak", Heart], ["yulduz", Star], ["xabar", MessageCircle]],
};

const pages: [string, IconType][] = [["Bosh sahifa", Home], ["Katalog", BagIcon], ["Biz haqimizda", Info], ["Aksiyalar", Star], ["Aloqa", Phone], ["Savol-javob (FAQ)", MessageCircle]];
const linkTabs = ["Sahifa", "Bo'lim", "Tashqi havola", "Telefon", "Telegram"];
const hints: Record<string, [string, string, RegExp]> = { "Tashqi havola": ["https://example.uz", "https:// bilan boshlansin", /^https?:\/\/\S+\.\S+/], Telefon: ["+998 90 123 45 67", "To'liq raqam yozing", /^\+?[\d\s]{9,}$/], Telegram: ["@modauz_uz", "@ bilan boshlansin", /^@\w{4,}$/] };

function toHex(h: number, s: number, v: number) {
  const f = (n: number) => { const k = (n + h / 60) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, "0"); };
  return `#${f(5)}${f(3)}${f(1)}`.toUpperCase();
}
function fromHex(hex: string): [number, number, number] {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  const h = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, max ? d / max : 0, max];
}

const card = "relative rounded-[15px] bg-white p-[15px] shadow-[0_12px_40px_rgba(30,60,140,.16)]";

function Picker({ n, title, className, children }: { n: number; title: string; className?: string; children: React.ReactNode }) {
  return <section className={className}><h2 className="mb-[21px] ml-[2px] flex h-[33px] w-fit items-center gap-[12px] whitespace-nowrap rounded-full bg-white pl-[4px] pr-[14px] text-[15px] font-semibold shadow-[0_4px_16px_rgba(20,50,120,.09)]"><span className="grid size-[30px] place-items-center rounded-full bg-[linear-gradient(145deg,#8aaeff,#6b93f8)] text-[14.5px] text-white">{n}</span>{title}</h2>{children}</section>;
}

const Arrow = ({ className }: { className?: string }) => <span className={cn("absolute -top-[8px] size-[18px] rotate-45 rounded-[3px] bg-white", className)} />;

export default function Page() {
  const app = useApp();
  const [group, setGroup] = useState("Savdo");
  const [query, setQuery] = useState("");
  const [icon, setIcon] = useState("xarid sumka");
  const [tab, setTab] = useState("Sahifa");
  const [target, setTarget] = useState("Bosh sahifa");
  const [address, setAddress] = useState("");
  const [blank, setBlank] = useState(true);
  const [[hue, sat, val], setColor] = useState<[number, number, number]>([216, 0.86, 0.88]);
  const [text, setText] = useState("0066FF");
  const [alpha, setAlpha] = useState(100);
  const [theme, setTheme] = useState(["#0A5CFF", "#12B5B0", "#0B1233", "#D3D9EA", "#F5F8FF"]);
  const color = `#${text}`;
  const pick = (next: [number, number, number]) => { const hex = toHex(...next); setColor(next); setText(hex.slice(1)); app.patchStyle({ primary: hex }); };
  const choose = (hex: string) => { setColor(fromHex(hex)); setText(hex.slice(1)); app.patchStyle({ primary: hex }); };
  const found = (query ? Object.values(icons).flat() : icons[group]).filter(([name]) => name.includes(query.trim().toLowerCase()));
  const menu: [string, IconType, () => void][] = [
    ["Sozlash", Settings, () => app.toast("info", "Sozlamalar o'ng panelda ochiladi")],
    ["Nusxa olish", Copy, () => { const hero = app.sections.find((section) => section.id === "hero"); if (hero) app.addSection({ ...hero, id: app.newId("sec"), data: { ...hero.data } }, "hero"); app.toast("success", "Nusxa yaratildi"); }],
    ["Yuqoriga ko'chirish", ArrowUp, () => { app.moveSection("hero", -1); app.toast("success", "Bo'lim ko'chirildi"); }],
    ["Pastga ko'chirish", ArrowDown, () => { app.moveSection("hero", 1); app.toast("success", "Bo'lim ko'chirildi"); }],
    ["Saqlangan bo'limlarga qo'shish", Layers, () => app.toast("success", "Saqlangan bo'limlarga qo'shildi")],
    ["Yashirish", EyeOff, () => { app.toggleSection("hero"); app.toast("info", "Bo'lim ko'rinishi almashdi"); }],
  ];
  const saveLink = () => {
    const rule = hints[tab];
    if (rule && !rule[2].test(address.trim())) { app.toast("error", rule[1]); return; }
    app.toast("success", `Havola saqlandi: ${rule ? address.trim() : target}${blank ? " (yangi oynada)" : ""}`);
  };
  const checker = "repeating-conic-gradient(#d5e1f7 0 25%, #fff 0 50%) 0 0/10px 10px";
  return (
    <div className="relative h-screen overflow-hidden bg-[#f4f7ff] tracking-[-0.04em] text-ink">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-45 blur-[5px]" aria-hidden inert><StudioWorkspace view="hero" /></div>
      <div className="relative z-20"><EditorTop onSave={() => app.toast("success", "O'zgarishlar saqlandi")} /></div>
      <div className="panel-scroll absolute inset-x-0 bottom-0 top-[52px] z-10 overflow-auto bg-white/35 px-4 pb-6 pt-[27px] lg:px-[43px]">
        <div className="flex w-fit items-center gap-[12px] rounded-[16px] bg-white/75 pr-4 shadow-[0_0_24px_16px_rgba(255,255,255,.75)] lg:ml-[45px]"><Layers className="size-[42px]" strokeWidth={1.5} /><div><h1 className="text-[26px] font-bold leading-tight tracking-[-0.055em]">Popover va tanlov oynalari (Pickers)</h1><p className="text-[15.5px] text-body">Editorda uchraydigan asosiy ochiluvchi oynalar (popovers) va tanlov oynalari.</p></div></div>
        <div className="mt-[57px] grid gap-x-[16px] gap-y-8 md:grid-cols-2 xl:grid-cols-[282px_292px_343px_268px] xl:gap-x-[20px]">
          <Picker n={1} title="Bo'lim “...” menyusi">
            <div className="flex h-[39px] items-center justify-between rounded-[11px] bg-white pl-[15px] pr-[5px] text-[12.5px] font-medium shadow-[0_8px_30px_rgba(30,60,140,.13)]"><span className="flex items-center gap-[7px]"><Settings className="size-[18px]" strokeWidth={1.6} /> Sozlash</span><span className="flex items-center gap-[7px]"><Copy className="size-[17px]" strokeWidth={1.6} /> Nusxa</span><span className="flex items-center gap-[6px]"><EyeOff className="size-[18px]" strokeWidth={1.6} /> Yashirish</span><span className="grid h-[31px] w-[36px] place-items-center rounded-[9px] bg-[#dfeaff]"><MoreHorizontal className="size-[18px]" /></span></div>
            <div className={cn(card, "ml-[14px] mt-[14px] p-[9px_15px_11px]")}><Arrow className="right-[17px]" />{menu.map(([label, Icon, run]) => <button key={label} type="button" onClick={run} className="flex h-[36.2px] w-full items-center gap-[15px] rounded-[8px] px-[8px] text-left text-[14px] font-medium hover:bg-[#f3f7ff]"><Icon className="size-[20px]" strokeWidth={1.6} /> {label}</button>)}<button type="button" onClick={() => app.toast("error", "Bosh qism majburiy bo'lim, uni o'chirib bo'lmaydi")} className="mt-[6px] flex h-[45px] w-full items-center gap-[15px] border-t border-line px-[8px] pt-[5px] text-left text-[14px] font-medium text-[#e8162c]"><Trash2 className="size-[20px]" strokeWidth={1.6} /> O&apos;chirish</button></div>
          </Picker>
          <Picker n={2} title="Ikonka tanlash (Icon picker)">
            <div className={card}><label className="flex h-[37px] items-center gap-[10px] rounded-[8px] border border-[#cdd9f0] px-[11px]"><Search className="size-[18px]" strokeWidth={1.8} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ikonka qidirish..." className="w-full min-w-0 bg-transparent text-[14px] outline-none placeholder:text-body" /></label>
              <div className="mt-[15px] flex justify-between rounded-[8px] bg-[#f5f8ff] text-[13px] font-medium">{Object.keys(icons).map((name) => <button key={name} type="button" onClick={() => { setGroup(name); setQuery(""); }} className={cn("h-[30px] rounded-[8px] px-[12px]", group === name && !query && "bg-primary text-white")}>{name}</button>)}</div>
              <div className="mt-[16px] grid min-h-[215px] grid-cols-5 content-start gap-[7px]">{found.map(([name, Icon], index) => <button key={`${name}-${index}`} type="button" aria-label={name} title={name} aria-pressed={icon === name} onClick={() => { setIcon(name); app.toast("success", `Ikonka tanlandi: ${name}`); }} className={cn("grid h-[48px] place-items-center rounded-[10px] border", icon === name ? "border-[1.6px] border-primary bg-[#dfeaff] text-[#0a3fd0]" : "border-line/70")}><Icon className="size-[26px]" strokeWidth={1.6} /></button>)}{found.length ? null : <p className="col-span-5 pt-8 text-center text-[13px] text-muted">Ikonka topilmadi</p>}</div></div>
          </Picker>
          <Picker n={3} title="Havola tanlash (Link picker)">
            <div className={cn(card, "min-h-[353px] pb-[17px]")}><Arrow className="left-[154px]" /><div className="relative flex justify-between text-[12.5px] font-medium">{linkTabs.map((name) => <button key={name} type="button" onClick={() => { setTab(name); setAddress(""); if (name === "Bo'lim") setTarget(app.sections[0]?.label ?? ""); if (name === "Sahifa") setTarget("Bosh sahifa"); }} className={cn("h-[30px] whitespace-nowrap rounded-[7px] px-[10px] tracking-[-0.05em]", tab === name ? "bg-primary text-white" : "bg-[#f5f8ff]")}>{name}</button>)}</div>
              <div className="panel-scroll mt-[17px] h-[214px] overflow-auto">{hints[tab] ? <label className="block pt-1 text-[13px] font-medium">{tab}<input value={address} onChange={(event) => setAddress(event.target.value)} placeholder={hints[tab][0]} className="mt-2 h-[38px] w-full rounded-[8px] border border-[#cdd9f0] px-3 text-[14px] outline-none focus:border-primary" /></label> : (tab === "Sahifa" ? pages : app.sections.map((section): [string, IconType] => [section.label, Layers])).map(([name, Icon]) => <label key={name} className={cn("flex h-[34px] cursor-pointer items-center border-b border-line/60 pl-[9px] text-[13.5px] font-medium", target === name && "rounded-[7px] border-transparent bg-[#e0eaff]")}><input type="radio" name="target" checked={target === name} onChange={() => setTarget(name)} className="sr-only" /><span className={cn("grid size-[17px] place-items-center rounded-full border-[1.5px]", target === name ? "border-primary" : "border-[#b5c0da]")}>{target === name ? <span className="size-[9px] rounded-full bg-primary" /> : null}</span><Icon className="ml-[18px] mr-[13px] size-[19px]" strokeWidth={1.6} /> {name}</label>)}</div>
              <div className="mt-[10px] flex items-center"><button type="button" role="switch" aria-checked={blank} aria-label="Yangi oynada ochish" onClick={() => setBlank(!blank)} className={cn("relative h-[20px] w-[36px] rounded-full", blank ? "bg-primary" : "bg-[#c8d2e6]")}><span className={cn("absolute top-[2px] size-[16px] rounded-full bg-white transition-all", blank ? "left-[18px]" : "left-[2px]")} /></button><span className="ml-[10px] text-[13px] font-medium">Yangi oynada ochish</span><button type="button" onClick={saveLink} className="ml-auto h-[33px] w-[104px] rounded-[9px] bg-primary text-[13.5px] font-medium text-white">Saqlash</button></div></div>
          </Picker>
          <Picker n={4} title="Rang tanlash (Color picker)">
            <div className={cn(card, "p-[17px]")}><Arrow className="left-[124px]" />
              <div className="relative flex gap-[11px]"><button type="button" aria-label="Rang maydoni" onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)} onPointerMove={(event) => { if (!event.buttons) return; const box = event.currentTarget.getBoundingClientRect(); pick([hue, Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)), Math.min(1, Math.max(0, 1 - (event.clientY - box.top) / box.height))]); }} onClick={(event) => { const box = event.currentTarget.getBoundingClientRect(); pick([hue, Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)), Math.min(1, Math.max(0, 1 - (event.clientY - box.top) / box.height))]); }} className="relative h-[148px] flex-1 touch-none rounded-[6px]" style={{ background: `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,${toHex(hue, 1, 1)})` }}><span className="absolute size-[17px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-white" style={{ left: `${sat * 100}%`, top: `${(1 - val) * 100}%` }} /></button><label className="relative h-[148px] w-[25px] overflow-hidden rounded-[6px]" style={{ background: `linear-gradient(to bottom, ${color}, transparent), ${checker}` }}><span className="sr-only">Shaffoflik</span><input type="range" min={0} max={100} value={alpha} onChange={(event) => setAlpha(Number(event.target.value))} className="absolute inset-0 size-full cursor-pointer opacity-0 [direction:rtl] [writing-mode:vertical-lr]" /><span className="pointer-events-none absolute inset-x-0 h-[3px] bg-white shadow" style={{ top: `calc(${100 - alpha}% - ${alpha === 100 ? 0 : 2}px)`, opacity: alpha === 100 ? 0 : 1 }} /></label></div>
              <label className="relative mt-[13px] block h-[11px] rounded-full bg-[linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)]"><span className="sr-only">Tus</span><input type="range" min={0} max={360} value={Math.round(hue)} onChange={(event) => pick([Number(event.target.value), sat, val])} className="absolute inset-0 size-full cursor-pointer opacity-0" /><span className="pointer-events-none absolute top-1/2 size-[17px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-white shadow" style={{ left: `${(hue / 360) * 100}%`, background: toHex(hue, 1, 1) }} /></label>
              <div className="mt-[15px] flex gap-[11px] text-[14px] font-medium"><label className="flex h-[31px] flex-1 overflow-hidden rounded-[8px] border border-[#cdd9f0]"><span className="grid w-[31px] place-items-center border-r border-line bg-[#f5f8ff]">#</span><input aria-label="Rang kodi" value={text} maxLength={6} onChange={(event) => { const next = event.target.value.replace(/[^0-9a-f]/gi, "").toUpperCase(); setText(next); if (next.length === 6) choose(`#${next}`); }} className="w-full min-w-0 px-[9px] outline-none" /></label><label className="relative w-[84px]"><select aria-label="Shaffoflik foizi" value={alpha} onChange={(event) => setAlpha(Number(event.target.value))} className="h-[31px] w-full appearance-none rounded-[8px] border border-[#cdd9f0] bg-white pl-[10px] outline-none">{[...new Set([100, 75, 50, 25, 0, alpha])].sort((a, b) => b - a).map((value) => <option key={value} value={value}>{value} %</option>)}</select><ChevronDown className="pointer-events-none absolute right-[7px] top-[8px] size-[16px]" /></label></div>
              <div className="mt-[15px] text-[12.5px] font-medium">Sayt ranglari (tema)</div><div className="mt-[6px] flex justify-between">{theme.slice(-5).map((item, index) => <button key={`${item}-${index}`} type="button" aria-label={item} onClick={() => choose(item)} className={cn("size-[30px] rounded-[8px] border border-line/70", item === color || (index === 0 && text === "0066FF") ? "ring-[1.6px] ring-primary ring-offset-[1.5px]" : "")} style={{ background: item }} />)}<button type="button" aria-label="Temaga qo'shish" onClick={() => { if (text.length === 6) { setTheme([...theme, color]); app.toast("success", `${color} temaga qo'shildi`); } }} className="grid size-[30px] place-items-center rounded-[8px] border border-line"><Plus className="size-[18px]" /></button></div>
              <div className="mt-[15px] text-[12.5px] font-medium">Oxirgi ishlatilgan</div><div className="mt-[6px] flex justify-between">{["#8B5CF6", "#0A66FF", "#BDF5E4", "#FFC2D9", "#FFDC6B", "#1B212C"].map((item) => <button key={item} type="button" aria-label={item} onClick={() => choose(item)} className="size-[30px] rounded-[8px]" style={{ background: item }} />)}</div></div>
          </Picker>
        </div>
      </div>
    </div>
  );
}
