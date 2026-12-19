"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, BadgePercent, Bold, BookOpen, Bookmark, Box, CalendarDays, CalendarX2, Check, ChevronDown, ChevronUp, CircleQuestionMark, Clock, Copy, CreditCard, Crown, Droplet, Ellipsis, ExternalLink, Eye, EyeOff, FileText, Flame, Gem, Gift, GripHorizontal, Grip, Headphones, Heart, House, Image as ImageIcon, Info, Italic, Layers, LayoutGrid, Link as LinkIcon, List, ListOrdered, MapPin, Megaphone, Minus, Moon, MousePointerClick, Move, Palette, Pencil, Percent, Phone, PlaySquare, Plus, Search, Send, Settings, Shield, ShoppingCart, Sparkles, SquarePen, Star, Store, Sun, Tag, Trash2, Truck, Type, Users, Wallet, X, Zap } from "lucide-react";
import { BrandTop, Btn, In, OkDot, Scr, Seg, Sheet, Thumb, Toggle, Veil, card, ph, type IconType } from "./phone-kit";
import { FadeHome, InstaTile } from "./phones-shop";
import { gallery } from "./phones-brand";
import { BagIcon, TelegramIcon } from "./icons";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./brand-icons";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

/* ----------------------------------------------------------- shop pieces */

const dashed = "outline outline-[2px] outline-dashed outline-[#2a5cf5]";

function ShopNav({ mark }: { mark?: "all" | "Biz haqimizda" | "Aloqa" }) {
  return (
    <div className={cn("mx-[6px] flex h-[40px] shrink-0 items-center rounded-[8px] bg-white pl-[12px] pr-[13px]", mark === "all" && dashed)}>
      <span className="flex items-center gap-[4px] text-[14.500px] font-semibold tracking-[-0.04em]"><BagIcon className="size-[19px]" strokeWidth={2} />ModaUZ</span>
      <span className="ml-auto flex items-center text-[8.800px] font-semibold tracking-[-0.03em]">{["Bosh sahifa", "Katalog", "Biz haqimizda", "Aloqa"].map((item) => <span key={item} className={cn("whitespace-nowrap rounded-[6px] px-[6px] py-[6px]", mark === item && cn(dashed, "text-[#0a3cae] outline-[1.500px]"))}>{item}</span>)}</span>
      <Search className="ml-[9px] size-[14px]" strokeWidth={2.3} />
      <span className="relative ml-[12px]"><ShoppingCart className="size-[17px]" strokeWidth={2.1} /><span className="absolute -right-[7px] -top-[7px] grid size-[13px] place-items-center rounded-full bg-[#0b1233] text-[8.500px] font-bold text-white">0</span></span>
    </div>
  );
}

/** Dusty pink hero of the demo shop. */
function PinkHero({ h, size = 27, className }: { h: number; size?: number; className?: string }) {
  return (
    <div className={cn("relative shrink-0 overflow-hidden bg-[linear-gradient(100deg,#cdb9b8,#dccccb_60%)]", className)} style={{ height: h }}>
      <img src={ph("pink")} alt="" className="absolute right-0 top-0 h-full w-[56%] object-cover object-top" style={{ maskImage: "linear-gradient(90deg,transparent,black 26%)", WebkitMaskImage: "linear-gradient(90deg,transparent,black 26%)" }} />
      <div className="absolute inset-y-0 left-[7%] flex flex-col justify-center"><b className="leading-[1.14] tracking-[-0.045em]" style={{ fontSize: size }}>Yangi<br />kolleksiya</b><span className="mt-[5px] text-[16px] tracking-[-0.03em]">— 30% chegirma</span><span className="mt-[9px] inline-flex h-[29px] w-fit items-center rounded-full bg-white px-[15px] text-[12.500px] font-semibold">Xarid qilish →</span></div>
    </div>
  );
}

const Like = ({ size = 23 }: { size?: number }) => { const [on, setOn] = useState(false); return <button type="button" aria-label="Sevimli" aria-pressed={on} onClick={() => setOn(!on)} className="absolute right-[4px] top-[4px] grid place-items-center rounded-full bg-white shadow-[0_1px_4px_rgba(30,40,80,0.12)]" style={{ width: size, height: size }}><Heart className="size-[62%]" strokeWidth={2.1} fill={on ? "#f0323f" : "none"} stroke={on ? "#f0323f" : "currentColor"} /></button>; };

function DesignPane() {
  const { patchStyle } = useApp();
  const [tone, setTone] = useState("#ffffff");
  const [space, setSpace] = useState("normal");
  const [align, setAlign] = useState("left");
  return (
    <div className="mt-[16px] flex flex-col">
      <b className="text-[15px] font-semibold">Fon rangi</b>
      <div className="mt-[9px] flex gap-[13px]">{["#ffffff", "#f3f7ff", "#f7efe9", "#0e2a3f", "#0a63ff"].map((value) => <button key={value} type="button" aria-label={`Fon ${value}`} aria-pressed={tone === value} onClick={() => { setTone(value); patchStyle({ background: value }); }} className="size-[44px] rounded-[11px] border border-[#dbe4f4]" style={{ background: value, boxShadow: tone === value ? "0 0 0 2px #fff,0 0 0 4px #1769ff" : undefined }} />)}</div>
      <b className="mt-[20px] text-[15px] font-semibold">Oraliq</b><Seg className="mt-[8px] !bg-white" h={42} value={space} onChange={(id) => { setSpace(id); patchStyle({ density: id as "compact" | "normal" | "wide" }); }} items={[{ id: "compact", label: "Ixcham" }, { id: "normal", label: "O‘rta" }, { id: "wide", label: "Keng" }]} />
      <b className="mt-[20px] text-[15px] font-semibold">Matn joylashuvi</b><Seg className="mt-[8px] !bg-white" h={42} value={align} onChange={(id) => { setAlign(id); patchStyle({ heroAlign: id as "left" | "center" }); }} items={[{ id: "left", label: "Chapda" }, { id: "center", label: "O‘rtada" }]} />
    </div>
  );
}

/** Section editor: shop on top, sheet with the fields below. */
function EditScreen({ mark, shop, top, title, icon: Icon, children, shopBg }: { mark?: "all" | "Biz haqimizda" | "Aloqa"; shop: ReactNode; top: number; title: string; icon: IconType; children: ReactNode; shopBg?: string }) {
  const { toast } = useApp();
  const [tab, setTab] = useState("kontent");
  return (
    <Scr className={shopBg}>
      <BrandTop back="/m/p/55/2" size={18} save={() => toast("success", `${title}: saqlandi`)} />
      <div className="mt-[2px] flex shrink-0 flex-col border-t border-[#e8eef8] pt-[3px]"><ShopNav mark={mark} /><div className="mt-[5px]">{shop}</div></div>
      <Sheet top={top}>
        <Seg className="mt-[11px]" h={35} size={15} value={tab} onChange={setTab} items={[{ id: "kontent", label: "Kontent", icon: SquarePen }, { id: "dizayn", label: "Dizayn", icon: Palette }]} />
        <h2 className="mt-[12px] flex shrink-0 items-center gap-[12px] text-[19.500px] font-bold tracking-[-0.04em]"><Icon className="size-[25px] text-[#0a5cf0]" strokeWidth={2} />{title}</h2>
        <div className="scroll flex min-h-0 flex-1 flex-col pb-[32px]">{tab === "kontent" ? children : <DesignPane />}</div>
      </Sheet>
    </Scr>
  );
}

const Label = ({ children, className }: { children: ReactNode; className?: string }) => <b className={cn("block shrink-0 text-[14px] font-semibold tracking-[-0.02em]", className)}>{children}</b>;
const Trash = ({ onClick, label }: { onClick: () => void; label: string }) => <button type="button" aria-label={`${label}ni o‘chirish`} onClick={onClick} className="shrink-0 text-[#e8232f]"><Trash2 className="size-[21px]" strokeWidth={2} /></button>;
const swapBtn = "flex items-center justify-center gap-[9px] rounded-[10px] bg-[#e3eefe] text-[14px] font-medium text-[#0a52d6]";
function Swap({ className, onPick }: { className?: string; onPick?: (url: string) => void }) {
  const { toast } = useApp();
  return <label className={cn(swapBtn, "cursor-pointer", className)}><input type="file" accept="image/*" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) { onPick?.(URL.createObjectURL(file)); toast("success", "Rasm almashtirildi"); } }} /><ImageIcon className="size-[19px]" strokeWidth={1.9} />Almashtirish</label>;
}

/* ------------------------------------------------------- 72 bo'limlar 1 */

export function HeaderSheet() {
  const [items, setItems] = useState<[string, IconType][]>([["Bosh sahifa", House], ["Katalog", LayoutGrid], ["Biz haqimizda", Info], ["Aloqa", Phone]]);
  const [logo, setLogo] = useState("");
  const [off, setOff] = useState<string[]>([]);
  const extra: [string, IconType][] = [["Telefon raqam", Phone], ["Savat", ShoppingCart], ["Til (UZ / RU)", Globe2]];
  return (
    <EditScreen mark="all" top={312} title="Sarlavha (Menyu)" icon={Layers} shop={<PinkHero h={176} size={26} />}>
      <Label className="mt-[12px]">Logo</Label>
      <div className="mt-[6px] flex shrink-0 items-center justify-between"><span className="grid h-[46px] w-[178px] place-items-center rounded-[11px] border border-[#e4ebf7] bg-[#f3f7ff]">{logo ? <img src={logo} alt="Logo" className="max-h-[36px]" /> : <span className="flex items-center gap-[6px] text-[19px] font-semibold tracking-[-0.04em]"><BagIcon className="size-[26px]" strokeWidth={2} />ModaUZ</span>}</span><Swap className="h-[33px] px-[13px]" onPick={setLogo} /></div>
      <Label className="mt-[14px]">Menyu bandlari</Label>
      <div className={cn(card, "mt-[6px] shrink-0 !shadow-none")}>{items.map(([label, Icon], index) => <div key={`${label}${index}`} className="flex h-[32.500px] items-center border-b border-[#e8eef8] px-[8px] text-[14.500px] last:border-0"><button type="button" aria-label={`${label}ni yuqoriga`} onClick={() => index && setItems(items.map((item, at) => at === index - 1 ? items[index] : at === index ? items[index - 1] : item))}><GripHorizontal className="size-[18px]" strokeWidth={2.4} /></button><Icon className="ml-[17px] size-[18px]" strokeWidth={1.9} /><span className="ml-[15px] flex-1">{label}</span><Trash label={label} onClick={() => setItems(items.filter((_, at) => at !== index))} /></div>)}</div>
      <Btn look="line" icon={Plus} h={39} size={15.5} iconSize={18} className="mt-[13px] !border-[#b7cdf8]" onClick={() => setItems([...items, ["Yangi band", FileText]])}>Band qo‘shish</Btn>
      <div className="mt-[7px] shrink-0">{extra.map(([label, Icon]) => <div key={label} className="flex h-[41px] items-center border-b border-[#e8eef8] px-[7px] text-[15.500px] last:border-0"><Icon className="size-[23px] text-[#0a5cf0]" strokeWidth={1.9} /><span className="ml-[16px] flex-1">{label}</span><Toggle on={!off.includes(label)} onChange={(next) => setOff(next ? off.filter((item) => item !== label) : [...off, label])} label={label} w={48} /></div>)}</div>
    </EditScreen>
  );
}
function Globe2({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth}><circle cx="12" cy="12" r="9.500" /><path d="M2.500 12h19M12 2.500c3 3 4 6 4 9.500s-1 6.500-4 9.500c-3-3-4-6-4-9.500s1-6.500 4-9.500zM4 7.500h16M4 16.500h16" /></svg>;
}

export function ProductsSectionSheet() {
  const [title, setTitle] = useState("Mashhur mahsulotlar");
  const [mode, setMode] = useState("Barchasi");
  const [count, setCount] = useState(8);
  const [row, setRow] = useState("3");
  const [price, setPrice] = useState(true);
  const modes: [string, string, IconType][] = [["Barchasi", "Barcha\nmahsulotlar", LayoutGrid], ["Toifa bo‘yicha", "Tanlangan\ntoifa mahsulotlari", Tag], ["Qo‘lda tanlash", "O‘zingiz\nmahsulot tanlang", List]];
  return (
    <EditScreen top={312} title="Mahsulotlar bo‘limi" icon={Layers} shop={<div className="h-[176px] border-t border-[#e8eef8] px-[8px] pt-[11px]"><div className="flex items-center justify-between px-[8px]"><b className="text-[16.500px] font-semibold tracking-[-0.04em]">{title || "Sarlavha"}</b><Link href="/s/moda-uz" className="text-[12px] font-medium text-[#0a5cf0]">Barchasini ko‘rish →</Link></div><div className={cn("mt-[9px] grid h-[104px] gap-[6px] rounded-[8px] bg-[#f1f5ff] p-[6px]", dashed, row === "2" ? "grid-cols-2" : "grid-cols-4")}>{["m-dress", "m-coat", "m-bag", "m-shoe"].slice(0, row === "2" ? 2 : 4).map((item) => <span key={item} className="relative overflow-hidden rounded-[8px] bg-[#f0ebe9]"><img src={ph(item)} alt="" className="h-[92px] w-full object-cover" /><Like size={25} /></span>)}</div></div>}>
      <Label className="mt-[15px]">Sarlavha</Label><In h={37} value={title} onChange={setTitle} className="mt-[7px]" />
      <Label className="mt-[18px]">Mahsulotlarni ko‘rsatish</Label>
      <div className="mt-[8px] grid shrink-0 grid-cols-3 gap-[8px]">{modes.map(([label, text, Icon]) => <button key={label} type="button" aria-pressed={mode === label} onClick={() => setMode(label)} className={cn(card, "relative flex h-[109px] flex-col items-center pt-[15px] text-[12px] leading-[1.35] tracking-[-0.03em] !shadow-none", mode === label && "!border-[1.800px] !border-[#1769ff] !bg-[#e9f1ff]")}><Icon className="mb-[8px] size-[24px] text-[#0a3cae]" strokeWidth={1.8} /><b className="mb-[6px] whitespace-nowrap text-[14px] font-semibold">{label}</b><span className="whitespace-pre-line text-[#46506c]">{text}</span>{mode === label ? <OkDot size={21} tone="#0a63ff" className="absolute right-[4px] top-[4px]" /> : null}</button>)}</div>
      <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-[#e8eef8] text-[16px] font-medium">Soni<span className="flex h-[35px] items-center rounded-[10px] border border-[#d9e2f2] bg-white"><button type="button" aria-label="Kamaytirish" onClick={() => setCount(Math.max(1, count - 1))} className="grid w-[42px] place-items-center"><Minus className="size-[18px]" /></button><span className="w-[68px] border-x border-[#e3eaf6] text-center text-[17px]">{count}</span><button type="button" aria-label="Ko‘paytirish" onClick={() => setCount(Math.min(48, count + 1))} className="grid w-[42px] place-items-center"><Plus className="size-[18px]" /></button></span></div>
      <div className="flex h-[56px] shrink-0 items-center justify-between text-[16px] font-medium">Qatorda<Seg className="w-[207px] !bg-white" h={34} size={16} value={row} onChange={setRow} items={[{ id: "2", label: "2" }, { id: "3", label: "3" }]} /></div>
      <div className="mt-[4px] flex h-[52px] shrink-0 items-center border-t border-[#e8eef8] text-[16px] font-medium"><Tag className="size-[23px] text-[#0a3cae]" strokeWidth={1.9} /><span className="ml-[15px] flex-1">Narxni ko‘rsatish</span><Toggle on={price} onChange={setPrice} label="Narxni ko‘rsatish" w={48} /></div>
    </EditScreen>
  );
}

const perks0: { title: string; text: string; icon: IconType }[] = [{ title: "Tez yetkazib berish", text: "(1–2 kun)", icon: Truck }, { title: "Sifat kafolati", text: "100% original", icon: Shield }, { title: "Qulay to‘lov", text: "Click, Payme, Uzum", icon: CreditCard }, { title: "Yordam", text: "7/24", icon: Headphones }];

export function FeaturesSheet() {
  const [perks, setPerks] = useState(perks0);
  const [open, setOpen] = useState(2);
  const change = (patch: Partial<(typeof perks0)[number]>) => setPerks(perks.map((perk, index) => (index === open ? { ...perk, ...patch } : perk)));
  const icons: IconType[] = [CreditCard, Wallet, Gift, Star, Truck, Shield];
  return (
    <EditScreen top={312} title="Afzalliklar" icon={Gem} shop={<div className="h-[176px] bg-[#f6f9ff] px-[8px] pt-[16px]"><div className={cn("grid h-[96px] grid-cols-4 items-center rounded-[8px] bg-white text-center text-[9.800px] leading-[1.4] tracking-[-0.035em]", dashed)}>{perks.slice(0, 4).map(({ title, text, icon: Icon }) => <span key={title}><span className="mx-auto mb-[4px] grid size-[33px] place-items-center rounded-[9px] bg-[#eef4ff] text-[#0a3cae]"><Icon className="size-[23px]" strokeWidth={1.8} /></span><b className="block whitespace-nowrap font-semibold">{title}</b>{text}</span>)}</div></div>}>
      <div className="mt-[8px] flex flex-col gap-[6px]">
        {perks.map(({ title, text, icon: Icon }, index) => open === index ? (
          <div key={index} className="shrink-0 rounded-[11px] border border-[#dbe7fb] bg-[#f4f8ff] pb-[10px]">
            <button type="button" aria-expanded onClick={() => setOpen(-1)} className="flex h-[38px] w-full items-center rounded-t-[11px] bg-[#e1ebff] px-[12px] text-[15.500px] font-semibold"><Icon className="size-[23px] text-[#0a5cf0]" strokeWidth={1.9} /><span className="ml-[16px] flex-1 border-l border-[#cfdcf5] pl-[9px] text-left">{title}</span><ChevronUp className="size-[20px] text-[#0a3cae]" /></button>
            <div className="px-[10px]"><div className="mt-[8px] flex items-start justify-between"><Label>Icon</Label><Trash label={title} onClick={() => { setPerks(perks.filter((_, at) => at !== index)); setOpen(-1); }} /></div>
              <div className="-mt-[4px] flex gap-[14px]"><span className="grid h-[38px] w-[78px] place-items-center rounded-[10px] bg-[#e3ecfd] text-[#0a5cf0]"><Icon className="size-[25px]" strokeWidth={1.8} /></span><button type="button" onClick={() => change({ icon: icons[(icons.indexOf(Icon) + 1) % icons.length] })} className={cn(swapBtn, "h-[30px] px-[11px] mt-[3px]")}><ImageIcon className="size-[18px]" strokeWidth={1.9} />Almashtirish</button></div>
              <Label className="mt-[9px]">Sarlavha</Label><In h={33} value={title} onChange={(value) => change({ title: value })} className="mt-[4px]" />
              <Label className="mt-[7px]">Matn</Label><In h={33} value={text} onChange={(value) => change({ text: value })} className="mt-[4px]" />
            </div>
          </div>
        ) : <button key={index} type="button" aria-expanded={false} onClick={() => setOpen(index)} className={cn(card, "flex h-[37px] shrink-0 items-center px-[12px] text-[15.500px] font-semibold !shadow-none")}><Icon className="size-[23px] text-[#0a5cf0]" strokeWidth={1.9} /><span className="ml-[16px] flex-1 border-l border-[#dfe6f3] pl-[9px] text-left">{title}</span><ChevronDown className="size-[20px]" /></button>)}
      </div>
      <Btn look="line" icon={Plus} h={45} size={16.5} iconSize={18} className="mt-[14px] !border-[#b7cdf8]" onClick={() => { setPerks([...perks, { title: "Yangi afzallik", text: "Qisqa izoh", icon: Star }]); setOpen(perks.length); }}>Band qo‘shish</Btn>
    </EditScreen>
  );
}

/* ------------------------------------------------------- 73 bo'limlar 2 */

export function AboutSheet() {
  const [title, setTitle] = useState("Biz haqimizda");
  const [text, setText] = useState("ModaUZ — zamonaviy kiyimlar, qulay narx va sifatli xizmatni ta’minlaydigan onlayn do‘kon.");
  const [look, setLook] = useState({ b: false, i: false });
  const [image, setImage] = useState("/design/rack-plant.jpg");
  const [stats, setStats] = useState([["5+", "Yillik tajriba"], ["10 000+", "Mamnun mijozlar"]]);
  const mark = (prefix: (index: number) => string) => setText(text.split("\n").map((line, index) => `${prefix(index)}${line.replace(/^(• |\d+\. )/, "")}`).join("\n"));
  const set = (row: number, cell: number, value: string) => setStats(stats.map((item, index) => (index === row ? item.map((old, at) => (at === cell ? value : old)) : item)));
  return (
    <EditScreen mark="Biz haqimizda" top={274} title="Biz haqimizda" icon={Info} shop={<div className="relative h-[134px] overflow-hidden bg-[#eeebe8]"><img src={image || "/design/rack-plant.jpg"} alt="" className="absolute right-0 top-0 h-full w-[54%] object-cover" style={{ maskImage: "linear-gradient(90deg,transparent,black 30%)", WebkitMaskImage: "linear-gradient(90deg,transparent,black 30%)" }} /><div className="absolute left-[31px] top-[18px]"><b className="text-[24px] tracking-[-0.045em]">{title}</b><p className="mt-[7px] text-[14px] leading-[1.4] text-[#36415f]">ModaUZ — zamonaviy va<br />sifatli kiyimlar do‘koni.</p></div></div>}>
      <Label className="mt-[11px]">Sarlavha</Label><In h={36} value={title} onChange={setTitle} className="mt-[5px]" />
      <Label className="mt-[12px]">Matn</Label>
      <div className="mt-[5px] shrink-0 rounded-[10px] border border-[#d5dff0] bg-white"><div className="flex h-[38px] items-center gap-[19px] border-b border-[#e8eef8] px-[17px] [&_button]:p-[1px]"><button type="button" aria-label="Qalin" aria-pressed={look.b} onClick={() => setLook({ ...look, b: !look.b })} className={look.b ? "text-[#0a5cf0]" : ""}><Bold className="size-[19px]" strokeWidth={2.6} /></button><button type="button" aria-label="Qiya" aria-pressed={look.i} onClick={() => setLook({ ...look, i: !look.i })} className={look.i ? "text-[#0a5cf0]" : ""}><Italic className="size-[19px]" strokeWidth={2.4} /></button><span className="h-[20px] w-px bg-[#dfe6f3]" /><button type="button" aria-label="Ro‘yxat" onClick={() => mark(() => "• ")}><List className="size-[20px]" /></button><button type="button" aria-label="Raqamli ro‘yxat" onClick={() => mark((index) => `${index + 1}. `)}><ListOrdered className="size-[20px]" /></button><span className="h-[20px] w-px bg-[#dfe6f3]" /><button type="button" aria-label="Havola qo‘shish" onClick={() => setText(`${text} https://`)}><LinkIcon className="size-[19px]" /></button></div><textarea value={text} aria-label="Matn" rows={2} onChange={(event) => setText(event.target.value)} className={cn("block w-full resize-none bg-transparent px-[17px] py-[7px] text-[14px] leading-[1.42] outline-none", look.b && "font-bold", look.i && "italic")} /></div>
      <Label className="mt-[12px]">Rasm</Label>
      <div className="mt-[5px] flex shrink-0 items-center gap-[19px]">{image ? <Thumb src={image} w={131} h={58} r={10} /> : <span className="grid h-[58px] w-[131px] place-items-center rounded-[10px] border border-dashed border-[#9cb9ef] text-[13px] text-[#5d6a89]">Rasm yo‘q</span>}<Swap className="h-[37px] flex-1" onPick={setImage} /><Trash label="Rasm" onClick={() => setImage("")} /></div>
      <Label className="mt-[14px]">Raqamlar</Label>
      <div className="mt-[7px] flex shrink-0 flex-col gap-[8px]">{stats.map((row, index) => <div key={index} className="flex items-center gap-[10px]"><GripHorizontal className="ml-[4px] size-[21px] shrink-0" strokeWidth={2.2} />{row.map((value, cell) => <input key={cell} value={value} aria-label={cell ? "Izoh" : "Raqam"} onChange={(event) => set(index, cell, event.target.value)} className={cn("h-[33px] min-w-0 rounded-[9px] border border-[#d5dff0] bg-white px-[12px] text-[14px] outline-none focus:border-[#1769ff]", cell ? "flex-1" : "w-[109px]")} />)}<span className="w-[4px]" /><Trash label="Raqam" onClick={() => setStats(stats.filter((_, at) => at !== index))} /></div>)}</div>
      <Btn look="line" icon={Plus} h={39} size={15.5} iconSize={18} className="mt-[11px] !border-[#b7cdf8]" onClick={() => setStats([...stats, ["", "Izoh"]])}>Qo‘shish</Btn>
    </EditScreen>
  );
}

export function GallerySheet() {
  const [list, setList] = useState([gallery[0], gallery[1], gallery[2], gallery[4], gallery[3], gallery[5], gallery[6], gallery[7]]);
  const [view, setView] = useState("grid");
  const [held, setHeld] = useState("");
  const drop = (to: string) => { if (!held || held === to) return; const rest = list.filter((item) => item !== held); const at = list.indexOf(to); setList([...rest.slice(0, at), held, ...rest.slice(at)]); setHeld(""); };
  return (
    <EditScreen top={274} title="Galereya" icon={ImageIcon} shop={<div className="flex h-[134px] justify-between bg-[linear-gradient(180deg,#f3f7ff,#e7effd)] pl-[27px] pr-[3px] pt-[17px]"><span><b className="text-[21px] tracking-[-0.045em]">Galereya</b><p className="mt-[7px] text-[11.500px] leading-[1.4] text-[#36415f]">Bizning mahsulotlar va jamoa<br />haqidagi suratlar.</p></span><span className={cn("flex gap-[4px]", view === "slide" && "overflow-hidden")}>{[gallery[6], gallery[1], gallery[2]].map((src, index) => <Thumb key={src} src={src} w={index === 2 ? 52 : 67} h={80} r={10} />)}</span></div>}>
      <div className="mt-[17px] grid shrink-0 grid-cols-3 gap-x-[8px] gap-y-[8px]">
        {list.map((src) => <span key={src} draggable onDragStart={() => setHeld(src)} onDragOver={(event) => event.preventDefault()} onDrop={() => drop(src)} className={cn("relative h-[115px] overflow-hidden rounded-[11px]", held === src && "opacity-60")}><img src={src} alt="" draggable={false} className="size-full object-cover" /><span className="absolute left-[6px] top-[6px] grid size-[26px] cursor-grab place-items-center rounded-[8px] bg-white"><Grip className="size-[14px]" strokeWidth={3} /></span><button type="button" aria-label="Olib tashlash" onClick={() => setList(list.filter((item) => item !== src))} className="absolute right-[5px] top-[6px] grid size-[26px] place-items-center rounded-full bg-white"><X className="size-[16px]" strokeWidth={2.6} /></button></span>)}
        <label className="flex h-[115px] cursor-pointer flex-col items-center justify-center gap-[7px] rounded-[11px] border-[1.800px] border-dashed border-[#6b9dff] bg-[#f4f8ff] text-[15.500px] font-medium text-[#0a52d6]"><input type="file" accept="image/*" multiple className="sr-only" onChange={(event) => setList([...list, ...[...(event.target.files ?? [])].map((file) => URL.createObjectURL(file))])} /><Plus className="size-[24px]" />Rasm</label>
      </div>
      <Label className="mt-[15px]">Ko‘rinish</Label>
      <Seg className="mt-[7px] !bg-white" h={39} size={15} value={view} onChange={setView} items={[{ id: "grid", label: "To‘r", icon: LayoutGrid }, { id: "slide", label: "Karusel", icon: PlaySquare }]} />
    </EditScreen>
  );
}

export function FaqSheet() {
  const [list, setList] = useState([["Yetkazib berish qancha vaqt oladi?", "Toshkent bo‘ylab 1–2 kun."], ["Qanday to‘lov usullari mavjud?", "Hozirda Click, Payme va Uzum orqali onlayn to‘lov qilish mumkin. Shuningdek, buyurtmani qabul qilganda naqd to‘lov ham mavjud."], ["Mahsulotni qaytarish mumkinmi?", "Ha, 14 kun ichida."], ["O‘lchamni qanday tanlash mumkin?", "O‘lchamlar jadvaliga qarang yoki bizga yozing."]]);
  const [open, setOpen] = useState(1);
  const set = (cell: number, value: string) => setList(list.map((item, index) => (index === open ? item.map((old, at) => (at === cell ? value : old)) : item)));
  return (
    <EditScreen top={274} title="Savol-javob (FAQ)" icon={CircleQuestionMark} shop={<div className="relative h-[134px] overflow-hidden bg-[linear-gradient(90deg,#f2f6ff,#e4edfe)] pl-[27px] pt-[16px]"><b className="text-[24px] tracking-[-0.045em]">Savol-javob</b><p className="mt-[5px] text-[14px] leading-[1.4] text-[#36415f]">Ko‘p beriladigan savollarga<br />javoblar.</p><img src={ph("bubbles")} alt="" className="absolute right-[10px] top-[10px] h-[102px] w-[152px] object-contain mix-blend-multiply" style={{ maskImage: "radial-gradient(closest-side,black 82%,transparent)", WebkitMaskImage: "radial-gradient(closest-side,black 82%,transparent)" }} /></div>}>
      <div className="mt-[11px] flex flex-col gap-[6px]">
        {list.map(([question, answer], index) => open === index ? (
          <div key={index} className="shrink-0 rounded-[11px] border border-[#dbe7fb] bg-[#f1f6ff] pb-[9px]">
            <button type="button" aria-expanded onClick={() => setOpen(-1)} className="flex h-[32px] w-full items-center px-[9px] text-left text-[14.500px] font-semibold tracking-[-0.03em]"><CircleQuestionMark className="size-[20px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="ml-[12px] flex-1">{question}</span><ChevronUp className="size-[20px] text-[#0a3cae]" /></button>
            <div className="px-[13px]"><div className="flex justify-between"><Label>Savol</Label><Trash label="Savol" onClick={() => { setList(list.filter((_, at) => at !== index)); setOpen(-1); }} /></div><In h={33} value={question} size={14} onChange={(value) => set(0, value)} className="mt-[1px] mr-[26px]" /><Label className="mt-[6px]">Javob</Label><textarea value={answer} aria-label="Javob" rows={3} onChange={(event) => set(1, event.target.value)} className="mt-[4px] block w-full resize-none rounded-[10px] border border-[#d5dff0] bg-white px-[13px] py-[6px] text-[13px] leading-[1.32] outline-none focus:border-[#1769ff]" /></div>
          </div>
        ) : <button key={index} type="button" aria-expanded={false} onClick={() => setOpen(index)} className={cn(card, "flex h-[34px] shrink-0 items-center px-[9px] text-left text-[14.500px] font-semibold tracking-[-0.03em] !shadow-none")}><CircleQuestionMark className="size-[20px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="ml-[12px] flex-1">{question}</span><ChevronDown className="size-[20px]" /></button>)}
      </div>
      <Btn look="line" icon={Plus} h={42} size={16} iconSize={18} className="mt-[13px] !border-[#b7cdf8]" onClick={() => { setList([...list, ["Yangi savol", "Javob matni"]]); setOpen(list.length); }}>Savol qo‘shish</Btn>
      <button type="button" onClick={() => setList([...list, ["Do‘koningiz qayerda joylashgan?", "Toshkent, Chilonzor 12."], ["Ish vaqtingiz qanday?", "Har kuni 09:00 – 21:00."]])} className="mt-[17px] flex h-[68px] shrink-0 items-center gap-[14px] rounded-[12px] bg-[#e6effe] px-[12px] text-left text-[12.500px] leading-[1.4] text-[#36415f]"><Sparkles className="size-[29px] shrink-0 text-[#0a3cae]" strokeWidth={1.8} /><span className="flex-1"><b className="block text-[15px] font-semibold text-[#0b1233]">Namuna savollarni qo‘shish</b>Eng ko‘p beriladigan savollar ro‘yxatini avtomatik qo‘shamiz.</span><ChevronDown className="size-[21px] -rotate-90 text-[#0a3cae]" /></button>
    </EditScreen>
  );
}

/* ------------------------------------------------------- 74 bo'limlar 3 */

export function ContactSheet() {
  const [form, setForm] = useState<Record<string, string>>({ Telefon: "+998 91 234 56 78", Telegram: "@modauz", Instagram: "@modauz", Manzil: "Toshkent, Chilonzor 12" });
  const [hours, setHours] = useState(0);
  const [to, setTo] = useState("Telegram bot");
  const rows: [string, ReactNode][] = [["Telefon", <Phone key="p" className="size-[21px] text-[#0a5cf0]" />], ["Telegram", <TelegramIcon key="t" className="size-[21px] text-[#1c84ee]" />], ["Instagram", <InstaTile key="i" size={21} />], ["Manzil", <MapPin key="m" className="size-[22px] text-[#0a5cf0]" />]];
  const times = ["Har kuni, 09:00 – 21:00", "Dush–Shan, 09:00 – 20:00", "24 soat"];
  return (
    <EditScreen mark="Aloqa" top={274} title="Aloqa" icon={Phone} shop={<div className="relative h-[134px] overflow-hidden bg-[linear-gradient(90deg,#eef4ff,#dfeafd)] pl-[31px] pt-[19px]"><b className="text-[25px] tracking-[-0.045em]">{"Aloqa"}</b><p className="mt-[7px] text-[15px] leading-[1.35] text-[#36415f]">Biz bilan qulay usulda<br />bog‘laning.</p><span className="absolute right-[25px] top-[34px] flex gap-[19px]"><span className="grid size-[42px] place-items-center rounded-[11px] bg-[#0a63ff] text-white"><Phone className="size-[25px]" fill="currentColor" strokeWidth={1} /></span><span className="grid size-[42px] place-items-center rounded-[11px] bg-[linear-gradient(180deg,#35b6f4,#1b8fe0)] text-white"><TelegramIcon className="size-[26px]" /></span><InstaTile size={42} /></span></div>}>
      <div className="mt-[8px] shrink-0">{rows.map(([label, icon]) => <div key={label} className="flex h-[43.500px] items-center border-b border-[#eef2fa] pl-[12px]"><span className="grid w-[23px] place-items-center">{icon}</span><span className="ml-[12px] w-[101px] text-[15px] font-medium">{label}</span><input value={form[label]} aria-label={label} onChange={(event) => setForm({ ...form, [label]: event.target.value })} className="h-[36px] min-w-0 flex-1 rounded-[10px] border border-[#d5dff0] bg-white px-[14px] text-[15px] outline-none focus:border-[#1769ff]" /></div>)}</div>
      <div className="mt-[9px] flex shrink-0 items-center gap-[13px]"><span className="relative h-[99px] flex-1 overflow-hidden rounded-[11px]"><img src="/design/set/map.jpg" alt="Xarita" className="size-full object-cover" /><MapPin className="absolute left-1/2 top-1/2 size-[40px] -translate-x-1/2 -translate-y-[80%] text-[#0a5cf0]" fill="#0a63ff" stroke="#fff" strokeWidth={1.5} /></span><a href={`https://maps.google.com/?q=${encodeURIComponent(form.Manzil)}`} target="_blank" rel="noreferrer" className="flex h-[54px] w-[122px] items-center gap-[11px] rounded-[12px] bg-[#e3eefe] pl-[15px] text-[14.500px] font-medium leading-[1.4] text-[#0a3cae]"><BookOpen className="size-[22px]" />Xaritada<br />belgilash</a></div>
      <button type="button" onClick={() => setHours((hours + 1) % times.length)} className="mt-[13px] flex h-[37px] shrink-0 items-center pl-[5px] text-[15px] font-medium"><Clock className="size-[23px] text-[#0a3cae]" strokeWidth={1.8} /><span className="ml-[12px]">Ish vaqti</span><span className="ml-auto flex h-[34px] items-center gap-[12px] rounded-[10px] border border-[#d5dff0] bg-white px-[13px] text-[14px] font-normal">{times[hours]}<ChevronDown className="size-[16px] -rotate-90" /></span></button>
      <p className="mt-[7px] flex shrink-0 items-center gap-[13px] pl-[6px] text-[15px] font-semibold"><Send className="size-[21px] text-[#0a5cf0]" />Arizalar qayerga boradi?</p>
      <label className="relative mt-[7px] flex h-[40px] shrink-0 items-center rounded-[10px] border border-[#d5dff0] bg-white"><select value={to} onChange={(event) => setTo(event.target.value)} aria-label="Arizalar" className="size-full appearance-none bg-transparent px-[20px] text-[15.500px] outline-none"><option>Telegram bot</option><option>Email</option><option>Kabinet</option></select><ChevronDown className="pointer-events-none absolute right-[13px] size-[21px]" /></label>
    </EditScreen>
  );
}

const month = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
const human = (value: string) => `${Number(value.slice(8))}-${month[Number(value.slice(5, 7)) - 1]}, ${value.slice(0, 4)}`;

const DayPick = ({ value, set, right }: { value: string; set: (value: string) => void; right?: boolean }) => <label className="relative flex cursor-pointer items-center gap-[12px]">{right ? null : <CalendarDays className="size-[21px] text-[#0a3cae]" />}{human(value)}{right ? <CalendarDays className="size-[21px] text-[#0a3cae]" /> : null}<input type="date" value={value} onChange={(event) => event.target.value && set(event.target.value)} aria-label="Sana" className="absolute inset-0 opacity-0" /></label>;

export function PromoSheet() {
  const [form, setForm] = useState({ title: "Yangi kolleksiya", text: "– 30% chegirma", button: "Xarid qilish", link: "Katalog sahifasi" });
  const [bg, setBg] = useState("image");
  const [from, setFrom] = useState("2026-12-15");
  const [till, setTill] = useState("2027-01-31");
  const [hide, setHide] = useState(true);
  const rows: [keyof typeof form, string][] = [["title", "Sarlavha"], ["text", "Matn"], ["button", "Tugma matni"]];
  return (
    <EditScreen top={274} title="Aksiya banneri" icon={Megaphone} shop={<div className="px-[8px]"><div className={cn("relative mt-[2px] h-[120px] overflow-hidden rounded-[12px] text-white outline-offset-[3px]", dashed)} style={{ background: bg === "image" ? "linear-gradient(110deg,#0d2c74,#1b5ec4)" : "#12263c" }}>{bg === "image" ? <img src={ph("ai")} alt="" className="absolute right-[34px] top-0 h-full w-[170px] object-cover object-[60%_0]" style={{ maskImage: "linear-gradient(90deg,transparent 24%,black 50%,black 72%,transparent)", WebkitMaskImage: "linear-gradient(90deg,transparent 24%,black 50%,black 72%,transparent)" }} /> : null}<div className="absolute left-[21px] top-[13px]"><b className="text-[22px] tracking-[-0.045em]">{form.title}</b><p className="mt-[1px] text-[16px]">{form.text}</p><span className="mt-[6px] inline-flex h-[30px] items-center rounded-full bg-white px-[17px] text-[13px] font-semibold text-[#0b1233]">{form.button} →</span></div><span className="absolute right-[17px] top-[17px] grid h-[40px] place-items-center rounded-[10px] bg-[#12a79d] px-[8px] text-[18px] font-medium">-30%</span></div></div>}>
      <div className="mt-[8px] shrink-0">{rows.map(([key, label]) => <div key={key} className="flex h-[43.500px] items-center border-b border-[#eef2fa] text-[14.500px] font-medium"><span className="w-[118px]">{label}</span><input value={form[key]} aria-label={label} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="h-[34px] min-w-0 flex-1 rounded-[10px] border border-[#d5dff0] bg-white px-[14px] text-[15px] font-normal outline-none focus:border-[#1769ff]" /></div>)}
        <div className="flex h-[58px] items-center text-[14.500px] font-medium"><span className="w-[94px]">Havola</span><span className="relative flex h-[38px] flex-1 items-center rounded-[10px] border border-[#d5dff0] bg-white"><LinkIcon className="pointer-events-none absolute left-[14px] size-[20px] text-[#0a3cae]" /><select value={form.link} aria-label="Havola" onChange={(event) => setForm({ ...form, link: event.target.value })} className="size-full appearance-none bg-transparent pl-[53px] text-[15px] font-normal outline-none"><option>Katalog sahifasi</option><option>Aksiyalar</option><option>Aloqa</option></select><ChevronDown className="pointer-events-none absolute right-[10px] size-[20px]" /></span></div></div>
      <Label>Fon</Label>
      <div className="mt-[8px] flex shrink-0 gap-[15px]">{[["image", "Rasm", ImageIcon], ["color", "Rang", Type]].map(([id, label]) => <button key={String(id)} type="button" aria-pressed={bg === id} onClick={() => setBg(String(id))} className={cn("relative flex h-[53px] flex-1 items-center gap-[12px] rounded-[11px] border pl-[15px] text-[14.500px] font-medium", bg === id ? "border-[1.800px] border-[#1769ff] bg-[#eff5ff]" : "border-[#dfe7f5] bg-white")}>{id === "image" ? <ImageIcon className="size-[23px] text-[#0a3cae]" /> : <span className="ml-[13px] size-[19px] rounded-[6px] border-2 border-[#1d2745]" />}{String(label)}{id === "image" ? <Thumb src={ph("ai")} w={74} h={43} r={7} className="object-[60%_10%]" /> : <span className="ml-[12px] size-[25px] rounded-[7px] bg-[#1d2c44]" />}{bg === id ? <OkDot size={21} tone="#0a63ff" className="absolute -right-[3px] -top-[6px] border border-white" /> : null}</button>)}</div>
      <Label className="mt-[21px]">Aksiya muddati</Label>
      <div className="mt-[8px] flex h-[39px] shrink-0 items-center justify-between rounded-[10px] border border-[#d5dff0] bg-white px-[13px] text-[15px]"><DayPick value={from} set={(value) => { setFrom(value); if (value > till) setTill(value); }} />—<DayPick value={till} set={(value) => value >= from && setTill(value)} right /></div>
      <div className="mt-[7px] flex h-[49px] shrink-0 items-center pl-[7px] text-[15.500px] font-medium"><CalendarX2 className="size-[23px] text-[#0a3cae]" /><span className="ml-[13px] flex-1">Muddat tugagach yashirish</span><Toggle on={hide} onChange={setHide} label="Muddat tugagach yashirish" w={51} /></div>
    </EditScreen>
  );
}

export function FooterSheet() {
  const [logo, setLogo] = useState(true);
  const [text, setText] = useState("Zamonaviy kiyimlar do‘koni.");
  const [bg, setBg] = useState("dark");
  const [links, setLinks] = useState<Record<string, string>>({ Telegram: "https://t.me/modauz", Instagram: "https://instagram.com/modauz", Facebook: "https://facebook.com/modauz", YouTube: "https://youtube.com/@modauz" });
  const [off, setOff] = useState<string[]>([]);
  const nets: [string, ReactNode, IconType][] = [["Telegram", <TelegramIcon key="t" className="size-[20px] text-[#1c84ee]" />, TelegramIcon], ["Instagram", <InstaTile key="i" size={20} />, InstagramIcon], ["Facebook", <FacebookIcon key="f" className="size-[22px] text-[#1264e8]" />, FacebookIcon], ["YouTube", <YoutubeIcon key="y" className="size-[22px] text-[#f0222d]" />, YoutubeIcon]];
  const look = { dark: "bg-[#1d2938] text-white", light: "bg-[#f2f5fb] text-[#0b1233]", brand: "bg-[#0a63ff] text-white" }[bg as "dark"];
  return (
    <EditScreen top={274} title="Pastki qism (Footer)" icon={Layers} shop={<div className={cn("h-[140px] px-[26px] pt-[15px]", look)}><div className="flex items-start justify-between"><span>{logo ? <b className="flex items-center gap-[7px] text-[19px] font-semibold tracking-[-0.04em]"><BagIcon className="size-[25px]" strokeWidth={2} />ModaUZ</b> : null}<span className="mt-[6px] block text-[12.500px]">{text}</span></span><span className="mt-[11px] flex gap-[7px]">{nets.filter(([label]) => !off.includes(label)).map(([label, , Icon]) => <span key={label} className="grid size-[27px] place-items-center rounded-[8px] bg-white/12"><Icon className="size-[17px]" strokeWidth={1.9} /></span>)}</span></div><p className="mt-[13px] border-t border-current/20 pt-[13px] text-center text-[11.500px]">© 2026 ModaUZ. Barcha huquqlar himoyalangan.</p></div>}>
      <div className="mt-[6px] flex h-[42px] shrink-0 items-center border-b border-[#eef2fa] pl-[9px] text-[15px] font-medium"><BagIcon className="size-[22px]" /><span className="ml-[11px] flex-1">Logo</span><Toggle on={logo} onChange={setLogo} label="Logo" w={46} /></div>
      <Label className="mt-[7px]">Qisqa matn</Label><In h={36} size={14.5} value={text} onChange={setText} className="mt-[4px]" />
      <Label className="mt-[17px] !text-[15.500px]">Ijtimoiy tarmoqlar</Label>
      <div className="mt-[4px] shrink-0">{nets.map(([label, icon]) => <div key={label} className="flex h-[38.500px] items-center border-b border-[#eef2fa] pl-[4px] text-[14px] font-medium"><span className="grid w-[22px] place-items-center">{icon}</span><span className="ml-[10px] w-[73px]">{label}</span><input value={links[label]} aria-label={`${label} havolasi`} onChange={(event) => setLinks({ ...links, [label]: event.target.value })} className="h-[31px] min-w-0 flex-1 rounded-[9px] border border-[#d5dff0] bg-white px-[11px] text-[13px] font-normal tracking-[-0.03em] outline-none focus:border-[#1769ff]" /><Toggle on={!off.includes(label)} onChange={(next) => setOff(next ? off.filter((item) => item !== label) : [...off, label])} label={label} w={44} /></div>)}</div>
      <Label className="mt-[24px] !text-[15.500px]">Fon</Label>
      <Seg className="mt-[10px] !bg-white" h={38} size={14} value={bg} onChange={setBg} items={[{ id: "dark", label: "To‘q", icon: Moon }, { id: "light", label: "Och", icon: Sun }, { id: "brand", label: "Asosiy rang", icon: Droplet }]} />
    </EditScreen>
  );
}

/* ---------------------------------------------------------- 75 teginish */

function MiniGoods({ title = true }: { title?: boolean }) {
  return <div className="shrink-0 px-[21px]">{title ? <b className="text-[18.500px] font-semibold tracking-[-0.04em]">Mashhur mahsulotlar</b> : null}<div className="mt-[10px] grid grid-cols-3 gap-[9px]">{["m-dress", "m-coat", "m-bag"].map((item) => <span key={item} className="relative overflow-hidden rounded-[11px]"><img src={ph(item)} alt="" className="h-[123px] w-full object-cover" /><Like size={30} /></span>)}</div></div>;
}
const Frame75 = ({ children }: { children: ReactNode }) => <Scr><BrandTop back="/m/p/55/1" size={18} save /><div className="mt-[2px] border-t border-[#e8eef8] pt-[2px]"><ShopNav /></div>{children}</Scr>;

export function TouchStates() {
  const { toast } = useApp();
  const router = useRouter();
  const [pick, setPick] = useState(true);
  const acts: [string, IconType, () => void][] = [["Tahrirlash", Pencil, () => router.push("/m/p/56/1")], ["Yuqoriga", ArrowUp, () => toast("info", "Bo‘lim eng yuqorida")], ["Pastga", ArrowDown, () => toast("success", "Bo‘lim pastga tushdi")], ["Yashirish", EyeOff, () => router.push("/m/p/75/3")]];
  return (
    <Frame75>
      <div className="scroll flex min-h-0 flex-1 flex-col pt-[14px]">
        <button type="button" onClick={() => setPick(!pick)} aria-pressed={pick} className={cn("relative mx-[7px] shrink-0 rounded-[13px] text-left", pick && "outline outline-[3px] outline-[#1769ff]")}><PinkHero h={183} size={29} className="rounded-[12px]" />{pick ? <span className="absolute -top-[12px] left-[8px] flex h-[32px] items-center gap-[8px] rounded-[9px] border-2 border-white bg-[#0a63ff] px-[11px] text-[14px] font-medium text-white"><Layers className="size-[17px]" />Sarlavha (Hero)</span> : null}</button>
        <div className={cn(card, "mx-[21px] mt-[8px] flex h-[68px] shrink-0 items-center !rounded-[14px] text-[12.500px] font-medium")}>{acts.map(([label, Icon, run]) => <button key={label} type="button" onClick={run} className="flex flex-1 flex-col items-center gap-[7px] border-r border-[#edf1f9]"><Icon className="size-[20px]" />{label}</button>)}<button type="button" aria-label="Yana" onClick={() => router.push("/m/p/76/1")} className="grid w-[48px] place-items-center"><Ellipsis className="size-[22px]" strokeWidth={2.6} /></button></div>
        <div className="mt-[24px]"><MiniGoods /></div>
        <div className="relative mx-auto mt-[10px] shrink-0 rounded-[9px] border-[2.500px] border-[#1769ff] px-[25px] py-[9px] text-[14px] font-medium">Xarid qilish →{["-left-[8px] -top-[8px]", "-right-[8px] -top-[8px]", "-bottom-[8px] -left-[8px]", "-bottom-[8px] -right-[8px]"].map((at) => <span key={at} className={cn("absolute size-[13px] rounded-full border-[2.500px] border-[#1769ff] bg-white", at)} />)}</div>
        <div className={cn(card, "mx-auto mt-[12px] flex h-[45px] shrink-0 items-center gap-[25px] !rounded-[13px] px-[19px] text-[14px] font-medium")}><button type="button" onClick={() => router.push("/m/p/31/3")} className="flex items-center gap-[7px]"><span className="text-[17px]">Aa</span>Matn</button><button type="button" onClick={() => router.push("/m/p/76/3")} className="flex items-center gap-[7px]"><LinkIcon className="size-[19px]" />Havola</button><button type="button" onClick={() => router.push("/m/p/58/1")} className="flex items-center gap-[7px]"><Palette className="size-[20px]" />Uslub</button></div>
      </div>
    </Frame75>
  );
}

export function DragState() {
  const [down, setDown] = useState(false);
  return (
    <Frame75>
      <div className="scroll relative flex min-h-0 flex-1 flex-col">
        <PinkHero h={156} size={29} className="mx-[14px] mt-[4px] rounded-[11px]" />
        <div className={cn("flex flex-col", down && "flex-col-reverse")}>
          <button type="button" onClick={() => setDown(!down)} aria-label="Afzalliklarni ko‘chirish" className="relative z-10 mx-[13px] -mt-[9px] h-[148px] shrink-0 -rotate-2 cursor-grab touch-none rounded-[14px] border-[2.500px] border-[#1769ff] bg-white px-[14px] pt-[13px] text-left shadow-[0_14px_30px_rgba(20,60,160,0.25)]"><b className="flex items-center gap-[11px] text-[17px] font-semibold tracking-[-0.035em]"><Grip className="size-[18px]" strokeWidth={2.6} /><Gem className="size-[24px] text-[#0a5cf0]" />Afzalliklar</b><span className="mt-[9px] grid grid-cols-4 gap-[7px] text-center text-[11px] font-medium leading-[1.25] tracking-[-0.03em]">{perks0.map(({ title, icon: Icon }, index) => <span key={title} className="h-[79px] rounded-[10px] bg-[#f0f5ff] px-[2px] pt-[8px]"><Icon className="mx-auto mb-[5px] size-[29px] text-[#0a3cae]" strokeWidth={1.7} />{index === 3 ? "Yordam 24/7" : title}</span>)}</span><svg viewBox="0 0 24 28" className="absolute -bottom-[9px] right-[-7px] w-[37px]" aria-hidden><path d="M8 14V4.500a2 2 0 0 1 4 0V12l7 1.500a3 3 0 0 1 2.300 3L20.500 23a4 4 0 0 1-4 3.500h-4a4 4 0 0 1-3.200-1.600L3.500 17a1.900 1.900 0 0 1 2.700-2.700z" fill="#fff" stroke="#0b1233" strokeWidth="1.600" strokeLinejoin="round" /></svg></button>
          <div className="mx-[15px] mt-[12px] border-b-[3px] border-dashed border-[#2a74ff] pb-[7px] text-center text-[17px] font-medium text-[#0a3cdb]">Qo‘yib yuboring</div>
        </div>
        <Link href="/m/p/57/1" className="mx-auto mt-[6px] flex shrink-0 flex-col items-center"><span className="z-10 grid size-[36px] place-items-center rounded-full bg-[#0a63ff] text-white shadow-[0_5px_14px_rgba(0,96,255,0.4)]"><Plus className="size-[22px]" /></span><span className="-mt-[5px] rounded-[14px] bg-[#d5e5ff] px-[17px] py-[6px] text-[15px] font-medium text-[#0a3cdb]">Bo‘lim qo‘shish</span></Link>
        <div className="mt-[16px]"><MiniGoods /></div>
      </div>
    </Frame75>
  );
}

export function HiddenState() {
  const [hidden, setHidden] = useState(true);
  const [note, setNote] = useState(true);
  const show = () => { setHidden(!hidden); setNote(true); };
  return (
    <Frame75>
      <div className="scroll relative flex min-h-0 flex-1 flex-col">
        <PinkHero h={158} size={29} className="mx-[13px] mt-[4px] rounded-[11px]" />
        <div className={cn("mx-[13px] mt-[16px] flex h-[160px] shrink-0 flex-col rounded-[12px] border-[1.500px] px-[22px] pt-[14px]", hidden ? "border-dashed border-[#cbd5e7] bg-[repeating-linear-gradient(135deg,#f4f7fc_0_7px,#e9eef7_7px_9px)] text-[#a3adc2]" : "border-[#dfe7f5] bg-white")}><b className="flex items-center gap-[14px] text-[18px] font-semibold tracking-[-0.035em]"><Gem className="size-[25px]" />Afzalliklar</b>{hidden ? <span className="mx-auto mt-[13px] flex h-[38px] items-center gap-[10px] rounded-full bg-white px-[20px] text-[14.500px] font-medium text-[#0b1233] shadow-[0_2px_10px_rgba(40,80,170,0.12)]"><EyeOff className="size-[20px]" />Yashirilgan — saytda ko‘rinmaydi</span> : <span className="mt-[12px] grid grid-cols-4 text-center text-[11px]">{perks0.map(({ title, icon: Icon }) => <span key={title}><Icon className="mx-auto mb-[4px] size-[23px] text-[#0a5cf0]" />{title}</span>)}</span>}<button type="button" onClick={show} className="mx-auto mt-[12px] flex h-[36px] items-center gap-[9px] rounded-[10px] border-[1.500px] border-[#2a74ff] bg-white px-[18px] text-[15px] font-medium text-[#0a52d6]">{hidden ? <Eye className="size-[21px]" /> : <EyeOff className="size-[21px]" />}{hidden ? "Ko‘rsatish" : "Yashirish"}</button></div>
        <div className="mt-[31px]"><MiniGoods /></div>
      </div>
      {note ? <div role="status" className="absolute inset-x-[21px] bottom-[26px] z-30 flex h-[48px] items-center gap-[11px] rounded-[12px] bg-[#1b2536] px-[13px] text-[15px] font-medium text-white"><span className="grid size-[25px] place-items-center rounded-[8px] bg-[#20b26b]"><Check className="size-[16px]" strokeWidth={3} /></span>{hidden ? "Bo‘lim yashirildi" : "Bo‘lim ko‘rsatildi"}<span>·</span><button type="button" onClick={() => setHidden(!hidden)} className="text-[#8db8ff] underline underline-offset-2">Orqaga</button><button type="button" aria-label="Yopish" onClick={() => setNote(false)} className="ml-auto"><X className="size-[19px]" /></button></div> : null}
    </Frame75>
  );
}

const notes75: [IconType, string, string][] = [[MousePointerClick, "Bosilganda", "Istalgan bo‘lim yoki elementni bosing va tez tahrirlang."], [Move, "Uzoq bosib sudrash", "Bo‘limni ushlab, kerakli joyga sudrab o‘tkazing."], [EyeOff, "Yashirilgan", "Bo‘limni vaqtincha saytga ko‘rsatmaslik mumkin, istalgan vaqtda qayta yoqiladi."]];
export function extraCaption(id: string, index: number): ReactNode | null {
  if (id !== "75") return null;
  const [Icon, title, text] = notes75[index];
  return <span className="-mt-[5px] flex h-[91px] w-[380px] items-start gap-[20px] rounded-[15px] bg-[#dfeafd] px-[24px] pt-[9px] text-left"><Icon className="mt-[4px] size-[34px] shrink-0 text-[#0a5cf0]" strokeWidth={1.8} /><span className="text-[14.500px] font-normal leading-[1.3] text-[#36415f]"><b className="mb-[3px] block text-[19px] font-semibold text-[#0b1233]">{title}</b>{text}</span></span>;
}

/* ---------------------------------------------------------- 76 tanlagich */

const Under76 = () => <><Scr dim><BrandTop back="/m/p/75/1" size={18} save /><div className="mt-[2px] border-t border-[#e8eef8] pt-[2px]"><ShopNav /></div><PinkHero h={176} size={28} className="mt-[4px]" /></Scr><Veil /></>;

export function ActionsSheet() {
  const router = useRouter();
  const { toast } = useApp();
  const rows: [string, IconType, () => void][] = [["Sozlash", Settings, () => router.push("/m/p/56/1")], ["Nusxa olish", Copy, () => toast("success", "Nusxa olindi")], ["Yuqoriga", ArrowUp, () => toast("success", "Yuqoriga ko‘chdi")], ["Pastga", ArrowDown, () => toast("success", "Pastga ko‘chdi")], ["Saqlangan bo‘limlarga qo‘shish", Bookmark, () => toast("success", "Saqlangan bo‘limlarga qo‘shildi")], ["Yashirish", EyeOff, () => router.push("/m/p/75/3")]];
  return (
    <div className="relative h-full"><Under76 />
      <Sheet top={261} title="Amallar" size={25} close="/m/p/75/1" className="phone">
        <div className="mt-[14px] flex flex-col gap-[8px]">{rows.map(([label, Icon, run]) => <button key={label} type="button" onClick={run} className={cn(card, "flex h-[42px] shrink-0 items-center px-[12px] text-[16px] font-medium")}><Icon className="size-[23px]" strokeWidth={1.9} /><span className="ml-[17px] flex-1 text-left">{label}</span><ChevronDown className="size-[19px] -rotate-90" strokeWidth={2.2} /></button>)}<button type="button" onClick={() => router.push("/m/p/67/2")} className="mt-[4px] flex h-[43px] shrink-0 items-center rounded-[12px] bg-[#ffe6e8] px-[12px] text-[16px] font-medium text-[#e0202c]"><Trash2 className="size-[23px]" /><span className="ml-[17px] flex-1 text-left">O‘chirish</span><ChevronDown className="size-[19px] -rotate-90" /></button></div>
        <Btn look="gray" href="/m/p/75/1" h={46} size={17} className="mt-[24px]">Bekor qilish</Btn>
      </Sheet><FadeHome />
    </div>
  );
}

const iconSet: Record<string, [string, IconType][]> = {
  Savdo: [["sumka", BagIcon], ["savat", ShoppingCart], ["narx", Tag], ["sovg‘a", Gift], ["quti", Box], ["toj", Crown], ["yulduz", Star], ["yurak", Heart], ["foiz", Percent], ["chegirma", BadgePercent], ["olov", Flame], ["chaqmoq", Zap], ["qalqon", Shield], ["yordam", Headphones], ["do‘kon", Store], ["hamyon", Wallet]],
  Yetkazish: [["mashina", Truck], ["quti", Box], ["manzil", MapPin], ["vaqt", Clock]],
  Aloqa: [["telefon", Phone], ["telegram", TelegramIcon], ["yuborish", Send], ["operator", Headphones]],
  Ijtimoiy: [["telegram", TelegramIcon], ["instagram", InstagramIcon], ["facebook", FacebookIcon], ["youtube", YoutubeIcon]],
};

export function IconPicker() {
  const { toast } = useApp();
  const [tab, setTab] = useState("Savdo");
  const [pick, setPick] = useState("toj");
  const [text, setText] = useState("");
  const tabs: [string, IconType][] = [["Savdo", Store], ["Yetkazish", Truck], ["Aloqa", Phone], ["Ijtimoiy", Users]];
  const list = text ? Object.values(iconSet).flat().filter(([name], index, all) => name.includes(text.toLowerCase()) && all.findIndex(([other]) => other === name) === index) : iconSet[tab];
  return (
    <div className="relative h-full"><Under76 />
      <Sheet top={256} title="Ikonka tanlash" icon={Layers} size={24} close="/m/p/75/1" pad={16} className="phone">
        <label className="mt-[19px] flex h-[44px] shrink-0 items-center gap-[12px] rounded-[12px] bg-[#eaf0fc] px-[13px] text-[15.500px]"><Search className="size-[21px]" /><input value={text} onChange={(event) => setText(event.target.value)} placeholder="Ikonka qidirish..." className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#5d6a89]" /></label>
        <div className="mt-[17px] flex shrink-0 justify-between">{tabs.map(([label, Icon]) => <button key={label} type="button" aria-pressed={tab === label} onClick={() => { setTab(label); setText(""); }} className={cn("flex h-[32px] items-center gap-[5px] rounded-[9px] px-[9px] text-[13px] font-medium", tab === label ? "bg-primary text-white" : card)}><Icon className="size-[17px]" strokeWidth={1.9} />{label}</button>)}</div>
        <div className="scroll mt-[17px] grid min-h-0 grid-cols-4 gap-x-[9px] gap-y-[7px] pb-[4px]">{list.map(([name, Icon]) => <button key={name} type="button" aria-label={name} aria-pressed={pick === name} onClick={() => { setPick(name); toast("success", `Ikonka tanlandi: ${name}`); }} className={cn(card, "relative grid h-[64px] place-items-center", pick === name && "!border-[1.800px] !border-[#1769ff] !bg-[#e9f1ff] text-[#0a5cf0]")}><Icon className="size-[35px]" strokeWidth={1.7} />{pick === name ? <OkDot size={20} tone="#0a63ff" className="absolute right-[1px] top-[1px]" /> : null}</button>)}</div>
        {list.length ? null : <p className="py-[30px] text-center text-[15px] text-[#5d6a89]">Ikonka topilmadi</p>}
        <span className="mb-[48px] mt-auto flex justify-center gap-[7px]">{tabs.slice(0, 3).map(([label]) => <span key={label} className={cn("size-[11px] rounded-full", label === tab ? "bg-[#0a5cf0]" : "bg-[#d3dcee]")} />)}</span>
      </Sheet><FadeHome />
    </div>
  );
}

export function LinkPicker() {
  const { toast, patchStyle } = useApp();
  const [tab, setTab] = useState("Sahifa");
  const [page, setPage] = useState("Bosh sahifa");
  const [value, setValue] = useState("");
  const [blank, setBlank] = useState(true);
  const [colors, setColors] = useState(true);
  const [hex, setHex] = useState("#0066FF");
  const tabs: [string, IconType][] = [["Sahifa", FileText], ["Telefon", Phone], ["Telegram", Send], ["Tashqi", ExternalLink]];
  const pages: [string, IconType][] = [["Bosh sahifa", House], ["Katalog", LayoutGrid], ["Biz haqimizda", Info], ["Aloqa", Phone], ["Savat", ShoppingCart]];
  const choose = (next: string) => { setHex(next.toUpperCase()); if (/^#[0-9a-f]{6}$/i.test(next)) patchStyle({ primary: next }); };
  return (
    <div className="relative h-full"><Under76 />
      <Sheet top={246} title="Havola tanlash" icon={LinkIcon} size={24} close="/m/p/75/1" pad={15} className="phone">
        <div className={cn(card, "mt-[16px] flex h-[63px] shrink-0 overflow-hidden")}>{tabs.map(([label, Icon]) => <button key={label} type="button" aria-pressed={tab === label} onClick={() => setTab(label)} className={cn("flex flex-1 flex-col items-center justify-center gap-[6px] border-r border-[#edf1f9] text-[13.500px] font-medium last:border-0", tab === label && "rounded-[12px] bg-primary text-white")}><Icon className="size-[20px]" strokeWidth={1.9} />{label}</button>)}</div>
        {tab === "Sahifa" ? <div className={cn(card, "mt-[18px] shrink-0 px-[12px]")}>{pages.map(([label, Icon]) => <button key={label} type="button" role="radio" aria-checked={page === label} onClick={() => setPage(label)} className="flex h-[38.500px] w-full items-center border-b border-[#e8eef8] text-[14.500px] font-medium last:border-0"><Icon className="size-[22px]" strokeWidth={1.8} /><span className="ml-[14px] flex-1 text-left">{label}</span><span className={cn("grid size-[21px] place-items-center rounded-full border-2", page === label ? "border-[#0a63ff]" : "border-[#c3cad8]")}>{page === label ? <span className="size-[12px] rounded-full bg-[#0a63ff]" /> : null}</span></button>)}</div> : <In className="mt-[18px]" label={tab === "Telefon" ? "Telefon raqam" : tab === "Telegram" ? "Telegram nomi" : "Havola"} value={value} onChange={setValue} placeholder={tab === "Telefon" ? "+998 90 123 45 67" : tab === "Telegram" ? "@modauz" : "https://"} />}
        <div className="mt-[24px] flex shrink-0 items-center gap-[15px] px-[4px] text-[14.500px]"><ArrowUpRight className="size-[22px]" />Yangi oynada ochish</div>
        <div className="mt-[14px] flex w-[174px] shrink-0 justify-end"><Toggle on={blank} onChange={setBlank} label="Yangi oynada ochish" w={46} /></div>
        <Btn icon={Check} h={46} size={17} className="mt-[24px] !w-[174px]" onClick={() => toast("success", `Havola: ${tab === "Sahifa" ? page : value || tab}`)}>Saqlash</Btn>
      </Sheet>
      {colors ? <section className="phone absolute bottom-[3px] right-[2px] z-50 h-[314px] w-[190px] rounded-[16px] bg-white px-[12px] pt-[14px] shadow-[0_14px_40px_rgba(15,35,90,0.28)]">
        <div className="flex items-center gap-[8px] text-[14px] font-semibold"><Palette className="size-[19px]" />Rang tanlash<button type="button" aria-label="Yopish" onClick={() => setColors(false)} className="ml-auto"><X className="size-[19px]" /></button></div>
        <Label className="mt-[17px] !text-[11.500px]">Sayt ranglari (tema)</Label>
        <div className="mt-[10px] flex justify-between">{["#0066FF", "#22B4E0", "#83E8C8", "#6B1FE0", "#FF86BE"].map((tone) => <button key={tone} type="button" aria-label={tone} onClick={() => choose(tone)} className="grid size-[31px] place-items-center rounded-[8px] text-white" style={{ background: tone, boxShadow: hex === tone ? "0 0 0 2px #fff,0 0 0 3.5px #1769ff" : undefined }}>{hex === tone ? <Check className="size-[17px]" strokeWidth={2.6} /> : null}</button>)}</div>
        <Label className="mt-[16px] !text-[11.500px]">Boshqa rang</Label>
        <div className="mt-[8px] flex gap-[12px]"><label className="relative size-[31px] rounded-[8px] border-[4px] border-white outline outline-[1.500px] outline-[#1769ff]" style={{ background: hex }}><input type="color" value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : "#0066ff"} onChange={(event) => choose(event.target.value)} aria-label="Rang tanlash" className="absolute inset-0 size-full opacity-0" /></label><input value={hex} aria-label="Rang kodi" onChange={(event) => choose(event.target.value)} className="h-[32px] min-w-0 flex-1 rounded-[8px] border border-[#dbe4f4] px-[10px] text-[14.500px] outline-none" /></div>
        <div className="relative mt-[15px] h-[64px] rounded-[9px]" style={{ background: `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,${/^#[0-9a-f]{6}$/i.test(hex) ? hex : "#0066ff"})` }}><span className="absolute right-[22px] top-[14px] size-[14px] rounded-full border-2 border-white" /></div>
        <div className="mt-[13px] h-[10px] rounded-full bg-[linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)]" />
      </section> : null}
      <FadeHome />
    </div>
  );
}
