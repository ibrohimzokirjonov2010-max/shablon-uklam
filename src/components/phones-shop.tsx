"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUp, Bell, Box, CalendarDays, Camera, Check, ChevronRight, CircleCheck, Clock, Coins, Copy, CreditCard, Crown, ExternalLink, EyeOff, Globe, Image as ImageIcon, Lightbulb, Link2, Loader, LockKeyhole, Map as MapIcon, MapPin, MoreHorizontal, NotebookPen, Palette, Pencil, Percent, Phone, Pipette, Plus, QrCode, Rocket, Share2, ShoppingCart, Sparkles, SwitchCamera, Tag, Trash2, TrendingUp, User, Users, X, Zap } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Arrow, Bar, Btn, ChipRow, Dots, Find, FindFilter, Foot, In, Keypad, OkDot, Round, Scr, Seg, Sheet, ShopHead, ShopHero, ShopTop, Tabs, Tag2, Thumb, Tile, Title, Toggle, Veil, card, ph, som, type IconType } from "./phone-kit";
import { BagIcon, GoogleIcon, TeeIcon, TelegramIcon, WhatsappIcon } from "./icons";
import { InstagramIcon } from "./brand-icons";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const num = (value: string) => Number(value.replace(/\D/g, "")) || 0;
const spaced = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
export const FadeHome = () => <span className="fake-bar pointer-events-none absolute bottom-[9px] left-1/2 z-50 h-[5px] w-[144px] -translate-x-1/2 rounded-full bg-black" aria-hidden />;

export function InstaTile({ size = 34 }: { size?: number }) {
  return <span className="grid shrink-0 place-items-center bg-[radial-gradient(circle_at_30%_105%,#ffd85a_8%,#ff7a33_32%,#e1306c_58%,#8a3ab9_82%,#4c63d2)] text-white" style={{ width: size, height: size, borderRadius: size * 0.27 }}><InstagramIcon className="size-[68%]" /></span>;
}
export function TelegramTile({ size = 34, round = true }: { size?: number; round?: boolean }) {
  return <span className="grid shrink-0 place-items-center bg-[linear-gradient(180deg,#2fb1f2,#1b8fe0)] text-white" style={{ width: size, height: size, borderRadius: round ? "50%" : size * 0.27 }}><TelegramIcon className="size-[60%]" /></span>;
}
export function WhatsTile({ size = 34, round = true }: { size?: number; round?: boolean }) {
  return <span className="grid shrink-0 place-items-center bg-[#20c55b] text-white" style={{ width: size, height: size, borderRadius: round ? "50%" : size * 0.27 }}><WhatsappIcon className="size-[64%]" /></span>;
}
export function PayDot({ id }: { id: "click" | "payme" | "uzum" }) {
  const look = { click: ["C", "#0a78ff"], payme: ["P", "#22b8b2"], uzum: ["U", "#7000ff"] }[id];
  return <span className="inline-grid size-[18px] shrink-0 place-items-center rounded-[6px] text-[11.500px] font-bold text-white" style={{ background: look[1] }}>{look[0]}</span>;
}

/* -------------------------------------------------------------- 58 uslub */

const themes: { name: string; primary: string; tones: [string, string, string, string] }[] = [
  { name: "Ko‘k\nbiznes", primary: "#0060ff", tones: ["#1560f5", "#0a37a8", "#78aaff", "#c9ddff"] },
  { name: "Bordo\nmoda", primary: "#8a0f3c", tones: ["#92123f", "#5f0727", "#e1a3b4", "#f5d5dc"] },
  { name: "Qora va\noltin", primary: "#b8892f", tones: ["#0c0c0d", "#1d1a14", "#dcb765", "#f0dba8"] },
  { name: "Yashil\ntabiiy", primary: "#0b6b41", tones: ["#0f7346", "#07492b", "#a6dcbd", "#d8f2e2"] },
  { name: "Olovrang", primary: "#f06a00", tones: ["#f26b05", "#d95500", "#ffc48a", "#ffe3c4"] },
];

export function ColorsPhone() {
  const { patchStyle, toast } = useApp();
  const [pick, setPick] = useState(0);
  return (
    <Scr className="bg-[#f6f9ff]">
      <ShopTop back="/m/p/55/1" publish />
      <div className="mx-[17px] mt-[10px] shrink-0"><ShopHead h={50} /><ShopHero h={205} className="rounded-[10px]" /></div>
      <Dots className="mt-[18px]" />
      <Sheet top={406} size={26} pad={0} title="Ranglar" sub="Saytingiz uchun tayyor rang mavzulari." close="/m/p/55/1" className="[&_header]:ml-[20px] [&_header]:mr-[17px] [&_header]:pr-[36px]">
        <span className="mx-auto mt-[12px] flex h-[34px] shrink-0 items-center gap-[7px] rounded-[10px] bg-[#e2f8e6] px-[11px] text-[14.500px] font-medium text-[#0c7a34]"><CircleCheck className="size-[18px]" fill="#0fa035" stroke="#fff" strokeWidth={2.4} />Yaxshi o‘qiladi<Check className="size-[15px]" strokeWidth={2.5} /></span>
        <div className="scroll mt-[22px] flex shrink-0 gap-[8px] overflow-x-auto px-[6px] pb-[6px] pt-[3px]">
          {themes.map(({ name, primary, tones }, index) => (
            <button key={name} type="button" aria-pressed={pick === index} onClick={() => { setPick(index); patchStyle({ primary }); toast("success", "Rang qo‘llandi"); }} className={cn("relative flex h-[128px] w-[71px] shrink-0 flex-col items-center rounded-[12px] border bg-white pt-[20px] text-[12.500px] font-medium leading-[1.4]", pick === index ? "border-[1.800px] border-[#1769ff]" : "border-[#dfe7f5] shadow-[0_2px_7px_rgba(40,80,170,0.06)]")}>
              <span className="mb-[9px] grid h-[50px] w-[52px] shrink-0 grid-cols-2 overflow-hidden rounded-[9px]">{tones.map((tone) => <span key={tone} style={{ background: tone }} />)}</span><span className="whitespace-pre-line">{name}</span>
              {pick === index ? <OkDot size={20} tone="#0a63ff" className="absolute right-[4px] top-[5px]" /> : null}
            </button>
          ))}
        </div>
        <div className="mt-auto px-[17px] pb-[49px]"><Link href="/m/p/58/2" className="flex h-[47px] items-center rounded-[13px] border border-[#cddbf5] bg-white px-[18px] text-[16px] font-medium text-[#0a52d6]"><span className="flex flex-1 items-center justify-center gap-[16px]"><Palette className="size-[24px]" strokeWidth={1.9} />O‘z rangingiz</span><ChevronRight className="size-[21px] text-[#0b1233]" /></Link></div>
      </Sheet>
    </Scr>
  );
}

function hsvToHex(h: number, s: number, v: number) {
  const f = (n: number) => { const k = (n + h / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, "0"); };
  return `#${f(5)}${f(3)}${f(1)}`.toUpperCase();
}
function hexToHsv(hex: string): [number, number, number] {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
  const max = Math.max(r, g, b), span = max - Math.min(r, g, b);
  const hue = !span ? 0 : max === r ? ((g - b) / span) % 6 : max === g ? (b - r) / span + 2 : (r - g) / span + 4;
  return [(hue * 60 + 360) % 360, max ? span / max : 0, max];
}

export function ColorWheel() {
  const router = useRouter();
  const { patchStyle, toast } = useApp();
  const [hex, setHex] = useState("#2563EB");
  const [text, setText] = useState("#2563EB");
  const ring = useRef<HTMLDivElement>(null);
  const [hue, sat, val] = hexToHsv(hex);
  const [spin, setSpin] = useState(hue);
  const set = (value: string) => { setHex(value.toUpperCase()); setText(value.toUpperCase()); const next = hexToHsv(value); if (next[1] > 0.02) setSpin(next[0]); };
  function turn(event: ReactPointerEvent) {
    if (event.type === "pointermove" && event.buttons !== 1) return;
    const box = ring.current!.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5, y = (event.clientY - box.top) / box.height - 0.5;
    const far = Math.hypot(x, y) * 2;
    if (far > 0.8) { const angle = (Math.atan2(-y, x) * 180 / Math.PI + 360) % 360; setSpin(angle); const value = hsvToHex(angle, Math.max(sat, 0.4), Math.max(val, 0.4)); setHex(value); setText(value); }
    else { const value = hsvToHex(spin, Math.min(1, Math.max(0.03, x / 0.74 + 0.5)), Math.min(1, Math.max(0.03, 0.5 - y / 0.74))); setHex(value); setText(value); }
  }
  async function dropper() {
    const Eye = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
    if (!Eye) return toast("info", "Pipetka faqat kompyuterdagi Chrome’da ishlaydi");
    try { set((await new Eye().open()).sRGBHex); } catch { /* closed by the user */ }
  }
  const rad = spin * Math.PI / 180;
  return (
    <Scr>
      <ShopTop back="/m/p/58/1" publish />
      <Sheet top={104} size={26} title="O‘z rangingiz" sub="Brendingizga mos rangni tanlang." close="/m/p/58/1" className="fit-sheet">
        <div ref={ring} role="slider" aria-label="Rang doirasi" aria-valuenow={Math.round(spin)} aria-valuemin={0} aria-valuemax={360} tabIndex={0} onKeyDown={(event) => { const step = event.key === "ArrowRight" ? 5 : event.key === "ArrowLeft" ? -5 : 0; if (step) set(hsvToHex((spin + step + 360) % 360, sat, val)); }} onPointerDown={turn} onPointerMove={turn} className="relative mx-auto mt-[27px] size-[304px] shrink-0 cursor-crosshair touch-none rounded-full" style={{ background: "conic-gradient(from 90deg,#ff2a1f,#ff1f62,#f31ccf,#8a22ff,#2f35ff,#1280ff,#00c8e6,#00d27a,#2bd400,#a6ea00,#ffe600,#ff8a00,#ff2a1f)" }}>
          <span className="absolute inset-[39px] rounded-full bg-[#fcfdff]" />
          <span className="absolute inset-[47px] rounded-full" style={{ background: `linear-gradient(to top,#000,transparent 92%),linear-gradient(to right,#fff,${hsvToHex(spin, 1, 1)} 92%)` }} />
          <span className="absolute size-[35px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-white shadow-[0_2px_8px_rgba(0,0,0,0.25)]" style={{ left: 152 + Math.cos(rad) * 131, top: 152 - Math.sin(rad) * 131, background: hsvToHex(spin, 0.95, 1) }} />
        </div>
        <div className="mt-[17px] flex h-[48px] shrink-0 items-center rounded-[12px] border border-[#d9e3f4] bg-white"><span className="ml-[11px] size-[32px] rounded-[8px]" style={{ background: hex }} /><input aria-label="Rang kodi" value={text} onChange={(event) => { setText(event.target.value); if (/^#[0-9a-f]{6}$/i.test(event.target.value)) set(event.target.value); }} className="ml-[11px] h-full min-w-0 flex-1 border-x border-[#e3eaf6] px-[18px] text-[18px] outline-none" /><button type="button" aria-label="Pipetka" onClick={dropper} className="grid h-full w-[49px] place-items-center"><Pipette className="size-[22px]" strokeWidth={1.9} /></button></div>
        <b className="mt-[17px] text-[15.500px] font-semibold">So‘nggi ranglar</b>
        <div className="mt-[11px] flex justify-between">{["#0A63FF", "#0FAFC4", "#213A66", "#0A7A5C", "#9A0E48", "#DDB066"].map((value) => <button key={value} type="button" aria-label={`Rang ${value}`} onClick={() => set(value)} className="size-[45px] rounded-[10px]" style={{ background: value, boxShadow: value === hex || (hex === "#2563EB" && value === "#0A63FF") ? "0 0 0 3px #fff,0 0 0 5px #1769ff" : undefined }} />)}</div>
        <Foot className="pb-[49px]"><Btn h={48} after={Check} onClick={() => { patchStyle({ primary: hex }); toast("success", "Rang qo‘llandi"); router.push("/m/p/58/1"); }}>Qo‘llash</Btn></Foot>
      </Sheet>
    </Scr>
  );
}

const fonts: { id: "Inter" | "Manrope" | "Playfair" | "Montserrat"; text: string; family: string; serif?: boolean }[] = [
  { id: "Inter", text: "Inter — zamonaviy va aniq", family: "inherit" },
  { id: "Manrope", text: "Manrope — zamonaviy va do‘stona", family: "Manrope, Poppins, 'Segoe UI', sans-serif" },
  { id: "Playfair", text: "Playfair — nafis va premium", family: "'Playfair Display', Didot, 'Bodoni MT', Georgia, serif", serif: true },
  { id: "Montserrat", text: "Montserrat — toza va biznes uslubida", family: "Montserrat, 'Segoe UI', sans-serif" },
];

export function FontPhone() {
  const router = useRouter();
  const { patchStyle, toast } = useApp();
  const [font, setFont] = useState<(typeof fonts)[number]["id"]>("Inter");
  const [size, setSize] = useState("2");
  return (
    <Scr>
      <ShopTop back="/m/p/55/1" publish />
      <Sheet top={104} size={26} title="Shrift" sub="Saytingiz matnlari uchun shriftni tanlang." close="/m/p/55/1">
        <div className="mt-[17px] flex flex-col gap-[9px]">
          {fonts.map(({ id, text, family, serif }) => (
            <button key={id} type="button" aria-pressed={font === id} onClick={() => setFont(id)} className={cn(card, "flex h-[75px] items-center gap-[15px] px-[12px] text-left", font === id && "!border-[1.800px] !border-[#1769ff]")}>
              <span className={cn("grid size-[58px] place-items-center rounded-[10px] bg-[#f2f6fe] text-[27px] font-medium", serif && "font-bold italic")} style={{ fontFamily: family }}>Aa</span><span className="h-[46px] w-px bg-[#dfe6f3]" />
              <span className="min-w-0 flex-1 whitespace-nowrap text-[13px] text-[#36415f]"><b className="block text-[21px] leading-[1.25] text-[#0b1233]" style={{ fontFamily: family }}>Moda Uz</b>{text}</span>
              {font === id ? <OkDot size={25} tone="#0a63ff" /> : <span className="size-[25px] rounded-full border-[1.500px] border-[#c9d3e6]" />}
            </button>
          ))}
        </div>
        <b className="mt-[31px] text-[17px] font-semibold">Matn o‘lchami</b>
        <Seg className="mt-[11px] !bg-white" h={46} size={16} value={size} onChange={setSize} items={[{ id: "1", label: "Kichik" }, { id: "2", label: "O‘rta" }, { id: "3", label: "Katta" }]} />
        <Foot className="pb-[49px]"><Btn h={48} after={Check} onClick={() => { patchStyle({ font, bodySize: { 1: 14, 2: 16, 3: 18 }[size as "1"] }); toast("success", "Shrift qo‘llandi"); router.push("/m/p/55/1"); }}>Qo‘llash</Btn></Foot>
      </Sheet>
    </Scr>
  );
}

/* -------------------------------------------------------- 59 mahsulotlar */

type Good = { id: string; name: string; price: number; stock: number; image: string; cat: string };
const goods: Good[] = [
  { id: "g1", name: "Ko‘ylak Elegant", price: 350000, stock: 12, image: ph("p-dress"), cat: "koylak" },
  { id: "g2", name: "Kostyum Classic", price: 1250000, stock: 5, image: ph("p-suit"), cat: "kostyum" },
  { id: "g3", name: "Sumka Luxury", price: 780000, stock: 8, image: ph("p-bag"), cat: "sumka" },
  { id: "g4", name: "Hoodie Basic", price: 350000, stock: 0, image: ph("p-hood"), cat: "koylak" },
];
const cats = [{ id: "all", label: "Hammasi" }, { id: "koylak", label: "Ko‘ylaklar" }, { id: "kostyum", label: "Kostyumlar" }, { id: "sumka", label: "Sumkalar" }, { id: "tugagan", label: "Tugagan" }];
const match = (good: Good, cat: string, text: string) => (cat === "all" || good.cat === cat || (cat === "tugagan" && !good.stock)) && good.name.toLowerCase().includes(text.toLowerCase());
const GoodText = ({ good }: { good: Good }) => <span className="min-w-0 flex-1 text-left text-[14.500px] leading-[1.5]"><b className="block truncate text-[16px] font-semibold tracking-[-0.035em]">{good.name}</b><b className="block text-[15px]">{som(good.price)}</b><span className="flex items-center gap-[7px]"><Box className="size-[17px]" strokeWidth={1.8} />{good.stock} dona</span></span>;

function ProductList({ swipe }: { swipe?: boolean }) {
  const { toast } = useApp();
  const [list, setList] = useState(goods);
  const [text, setText] = useState("");
  const [cat, setCat] = useState("all");
  const [off, setOff] = useState(["g4"]);
  const [open, setOpen] = useState(swipe ? "g2" : "");
  const from = useRef(0);
  const shown = list.filter((good) => match(good, cat, text));
  return (
    <Scr className="bg-[#f9fbff]">
      <ShopTop back="/m" live publish />
      <div className="relative flex min-h-0 flex-1 flex-col">
        <Title size={24} className="mt-[4px] px-[17px]" right={<FindFilter />}>Mahsulotlar ({list.length + 20})</Title>
        <Find value={text} onChange={setText} placeholder="Mahsulot nomi bo‘yicha qidirish..." className="mx-[14px] mt-[9px]" size={14} />
        <ChipRow items={cats} value={cat} onChange={setCat} className="mt-[15px] px-[14px]" size={13} />
        <div className="scroll mt-[13px] flex min-h-0 flex-1 flex-col gap-[12px] px-[13px] pb-[20px]">
          {shown.map((good) => {
            const shut = off.includes(good.id);
            const pulled = open === good.id;
            return (
              <div key={good.id} className="relative h-[91px] shrink-0 touch-pan-y" onPointerDown={(event) => { from.current = event.clientX; }} onPointerUp={(event) => { const path = event.clientX - from.current; if (path < -40) setOpen(good.id); else if (path > 40) setOpen(""); }}>
                {pulled ? <div className="absolute inset-y-0 -right-[6px] flex overflow-hidden rounded-[12px] text-[13px]">
                  <Link href="/m/p/60/2" className="flex w-[72px] flex-col items-center justify-center gap-[8px] bg-[#0a63ff] text-white"><Pencil className="size-[26px]" strokeWidth={1.7} />Tahrirlash</Link>
                  <button type="button" onClick={() => { setList([...list, { ...good, id: `${good.id}-${list.length}`, name: `${good.name} (nusxa)` }]); setOpen(""); toast("success", "Nusxa olindi"); }} className="flex w-[71px] flex-col items-center justify-center gap-[8px] bg-[#e3eefe]"><Copy className="size-[25px] text-[#0a5cf0]" strokeWidth={1.7} />Nusxa</button>
                  <button type="button" onClick={() => { setList(list.filter((item) => item.id !== good.id)); toast("info", "Mahsulot o‘chirildi"); }} className="flex w-[72px] flex-col items-center justify-center gap-[8px] bg-[#f5343e] text-white"><Trash2 className="size-[25px]" strokeWidth={1.7} />O‘chirish</button>
                </div> : null}
                <div className={cn(card, "flex h-full items-center gap-[14px] pl-[7px] pr-[8px] transition-transform duration-200")} style={pulled ? { transform: "translateX(-106px)", width: 265, marginLeft: 0 } : undefined}>
                  <Thumb src={good.image} w={82} h={76} r={10} /><GoodText good={good} />
                  {pulled ? null : <span className="flex h-full flex-col items-end justify-between py-[11px]"><Toggle on={!shut} onChange={(next) => setOff(next ? off.filter((id) => id !== good.id) : [...off, good.id])} label={`${good.name} sotuvda`} w={45} /><Tag2 tone={good.stock ? "green" : "red"}>{good.stock ? "Sotuvda" : "Tugagan"}</Tag2></span>}
                </div>
              </div>
            );
          })}
          {shown.length ? null : <p className="py-[40px] text-center text-[15px] text-[#5d6a89]">Mahsulot topilmadi</p>}
        </div>
        <Link href="/m/p/60/1" aria-label="Mahsulot qo‘shish" className="absolute bottom-[7px] right-[17px] z-10 grid size-[54px] place-items-center rounded-full bg-primary text-white shadow-[0_8px_20px_rgba(0,96,255,0.35)]"><Plus className="size-[26px]" /></Link>
      </div>
      <Tabs active="products" />
    </Scr>
  );
}
export const ProductsPhone = () => <ProductList />;
export const SwipeProduct = () => <ProductList swipe />;

export function BulkProducts() {
  const { toast } = useApp();
  const [list, setList] = useState(goods);
  const [text, setText] = useState("");
  const [cat, setCat] = useState("all");
  const [on, setOn] = useState(["g1", "g2", "g3"]);
  const shown = list.filter((good) => match(good, cat, text));
  return (
    <Scr className="bg-[#f9fbff]">
      <ShopTop back="/m/p/59/1" live publish />
      <div className="mt-[1px] flex h-[38px] shrink-0 items-center px-[15px]"><Round href="/m/p/59/1" label="Bekor qilish" className="!size-[38px]"><X className="size-[20px]" strokeWidth={2.2} /></Round><b className="ml-[15px] text-[19px] font-semibold tracking-[-0.04em]">{on.length} ta tanlandi</b><button type="button" onClick={() => setOn(on.length === list.length ? [] : list.map((good) => good.id))} className="ml-auto text-[14px] font-medium text-[#0a5cf0]">Hammasini tanlash</button></div>
      <Find value={text} onChange={setText} placeholder="Mahsulot nomi bo‘yicha qidirish..." className="mx-[14px] mt-[12px]" size={14} />
      <ChipRow items={cats} value={cat} onChange={setCat} className="mt-[15px] px-[14px]" size={13} />
      <div className="scroll mt-[9px] flex min-h-0 flex-1 flex-col gap-[6px] px-[9px]">
        {shown.map((good) => {
          const picked = on.includes(good.id);
          return <button key={good.id} type="button" role="checkbox" aria-checked={picked} onClick={() => setOn(picked ? on.filter((id) => id !== good.id) : [...on, good.id])} className={cn("flex h-[79px] shrink-0 items-center gap-[12px] rounded-[12px] px-[10px]", picked && "bg-[#e9f2ff]")}><span className={cn("grid size-[24px] shrink-0 place-items-center rounded-[6px] border-[1.800px] text-white", picked ? "border-[#0a63ff] bg-[#0a63ff]" : "border-[#b9c5dc] bg-white")}>{picked ? <Check className="size-[17px]" strokeWidth={3} /> : null}</span><Thumb src={good.image} w={70} h={68} r={9} className="ml-[2px]" /><GoodText good={good} /><Tag2 tone={good.stock ? "green" : "red"}>{good.stock ? "Sotuvda" : "Tugagan"}</Tag2></button>;
        })}
      </div>
      <div className="mx-[9px] mb-[12px] flex h-[94px] shrink-0 items-center rounded-[13px] border-[1.500px] border-[#8fb6ff] bg-white text-[13.500px] font-medium">
        <b className="w-[116px] text-center text-[14px] font-semibold">{on.length} ta tanlandi:</b>
        {([["Narxni\no‘zgartirish", Tag, () => toast("info", "Yangi narxni 60-ekranda kiriting")], ["Yashirish", EyeOff, () => toast("success", `${on.length} ta mahsulot yashirildi`)]] as [string, IconType, () => void][]).map(([label, Icon, run]) => <button key={label} type="button" disabled={!on.length} onClick={run} className="flex h-[70px] flex-1 flex-col items-center gap-[6px] border-l border-[#e3eaf6] leading-[1.25] disabled:opacity-40"><Icon className="size-[27px]" strokeWidth={1.7} /><span className="whitespace-pre-line">{label}</span></button>)}
        <button type="button" disabled={!on.length} onClick={() => { setList(list.filter((good) => !on.includes(good.id))); setOn([]); toast("info", "Tanlanganlar o‘chirildi"); }} className="flex h-full flex-1 flex-col items-center gap-[7px] rounded-r-[12px] bg-[#fff5f5] pt-[12px] text-[#e0202c] disabled:opacity-40"><Trash2 className="size-[26px]" strokeWidth={1.8} />O‘chirish</button>
      </div>
      <Tabs active="products" />
    </Scr>
  );
}

/* ------------------------------------------------------- 60 yangi mahsulot */

function AddHead({ step, back }: { step: 1 | 2 | 3; back: string }) {
  return (
    <>
      <div className="phone-top relative flex h-[42px] shrink-0 items-center justify-center pt-[4px]"><Round href={back} label="Orqaga" flat className="!absolute left-[14px]"><ArrowLeft className="size-[22px]" strokeWidth={2.2} /></Round><b className="text-[17.500px] font-semibold tracking-[-0.035em]">Yangi mahsulot qo‘shish</b></div>
      <div className="mx-auto mt-[7px] flex w-[292px] shrink-0 items-center">
        {[1, 2, 3].map((item) => <span key={item} className={cn("flex items-center", item > 1 && "flex-1")}>{item > 1 ? <span className={cn("h-[3px] flex-1", item <= step ? "bg-[#0a63ff]" : "bg-[#d4deef]")} /> : null}<span className={cn("grid h-[26px] place-items-center rounded-full text-[14.500px] font-medium", item < step ? "w-[28px] bg-[#0a63ff] text-white" : item === step ? "w-[50px] bg-[#0a63ff] text-white" : "w-[50px] bg-[#e1e8f5] text-[#46506c]")}>{item < step ? <Check className="size-[16px]" strokeWidth={2.8} /> : `${item}/3`}</span></span>)}
      </div>
    </>
  );
}

const draft = { name: "Ko‘ylak Elegant", price: 350000, sale: 299000, cat: "Ko‘ylaklar" };

export function CameraPhone() {
  const { toast } = useApp();
  const [shots, setShots] = useState([ph("o-dress"), ph("c-back"), ph("c-fabric")]);
  const [pick, setPick] = useState(0);
  const [zoom, setZoom] = useState(1);
  const take = (event: React.ChangeEvent<HTMLInputElement>) => { const files = [...(event.target.files ?? [])]; if (files.length) { setShots([...shots, ...files.map((file) => URL.createObjectURL(file))]); toast("success", "Rasm qo‘shildi"); } };
  const round = "grid size-[48px] place-items-center rounded-full bg-black/60 text-white";
  return (
    <Scr>
      <AddHead step={1} back="/m/p/59/1" />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[17px]">
        <Title size={25} className="mt-[17px] px-[3px]" sub="Mahsulotning aniq va sifatli rasmlarini oling.">Rasm</Title>
        <div className="relative -mx-[4px] mt-[9px] h-[330px] shrink-0 overflow-hidden rounded-[15px] bg-[#cfc3b4]">
          <img src={ph("c-cam")} alt="" className="h-full w-full object-cover" style={{ transform: `scale(${zoom})` }} />
        </div>
        <span className="pointer-events-none relative -mt-[330px] flex h-[330px] shrink-0 flex-col items-end justify-start gap-[18px] pr-[7px] pt-[27px] [&>*]:pointer-events-auto">
          <button type="button" aria-label="Chaqmoq" onClick={() => toast("info", "Chaqmoq telefon kamerasida yoqiladi")} className={round}><Zap className="size-[24px]" fill="currentColor" strokeWidth={1.4} /></button>
          <button type="button" aria-label="Kamerani almashtirish" onClick={() => toast("info", "Kamera telefon ilovasida almashtiriladi")} className={round}><SwitchCamera className="size-[25px]" strokeWidth={1.8} /></button>
          <button type="button" aria-label="Kattalashtirish" onClick={() => setZoom(zoom === 1 ? 1.5 : 1)} className={cn(round, "text-[17px]")}>{zoom === 1 ? "1×" : "1.5×"}</button>
        </span>
        <div className="mt-[9px] flex shrink-0 items-center justify-between px-[18px]">
          <label className="grid size-[58px] cursor-pointer place-items-center rounded-full bg-white shadow-[0_3px_14px_rgba(40,80,170,0.14)]"><input type="file" accept="image/*" multiple className="sr-only" onChange={take} /><ImageIcon className="size-[30px]" strokeWidth={1.8} /><span className="sr-only">Galereya</span></label>
          <label className="grid size-[74px] cursor-pointer place-items-center rounded-full border-[4px] border-[#1769ff] bg-white"><input type="file" accept="image/*" capture="environment" className="sr-only" onChange={take} /><span className="sr-only">Suratga olish</span></label>
          <label className="grid size-[58px] cursor-pointer place-items-center rounded-full bg-white shadow-[0_3px_14px_rgba(40,80,170,0.14)]"><input type="file" accept="image/*" capture="environment" className="sr-only" onChange={take} /><Camera className="size-[30px]" strokeWidth={1.8} /><span className="sr-only">Kamera</span></label>
        </div>
        <b className="mt-[17px] px-[3px] text-[15.500px] font-semibold">Olingan rasmlar ({shots.length})</b>
        <div className="scroll mt-[8px] flex shrink-0 gap-[12px] overflow-x-auto p-[3px]">
          {shots.map((shot, index) => <span key={shot} className="relative shrink-0"><button type="button" aria-label={`Rasm ${index + 1}`} aria-pressed={pick === index} onClick={() => setPick(index)} className={cn("block overflow-hidden rounded-[11px]", pick === index && "outline outline-[2.5px] outline-[#1769ff]")}><Thumb src={shot} w={97} h={89} r={0} /></button><button type="button" aria-label="Rasmni olib tashlash" onClick={() => { setShots(shots.filter((item) => item !== shot)); setPick(0); }} className="absolute right-[4px] top-[3px] grid size-[26px] place-items-center rounded-full bg-white shadow"><X className="size-[15px]" strokeWidth={2.6} /></button></span>)}
        </div>
        <Btn href="/m/p/60/2" look="line" icon={Sparkles} h={46} size={16.5} className="mb-[40px] mt-[16px]" onClick={() => toast("info", "AI fon o‘chirish tez orada ulanadi. Davom etamiz")}>Fonni olib tashlash (AI)</Btn>
      </div>
    </Scr>
  );
}

export function ProductInfoPhone() {
  const router = useRouter();
  const [name, setName] = useState(draft.name);
  const [price, setPrice] = useState(draft.price);
  const [sale, setSale] = useState(draft.sale);
  const [text, setText] = useState("Zamonaviy va nafis ko‘ylak. Kundalik kiyim uchun ham, maxsus tadbirlar uchun ham mos.");
  const [edit, setEdit] = useState(false);
  return (
    <Scr>
      <AddHead step={2} back="/m/p/60/1" />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[20px] pb-[10px]">
        <Title size={25} className="mt-[14px]" sub="Mahsulot haqida asosiy ma’lumotlarni kiriting.">Ma’lumot</Title>
        <div className="mt-[12px] flex flex-col gap-[9px]">
          <In label="Nomi" h={38} size={15.5} value={name} onChange={setName} />
          <In label="Narxi (so‘m)" h={38} size={16} focus mode="numeric" value={price ? spaced(price) : ""} onChange={(value) => setPrice(num(value))} />
          <In label={<>Chegirmali narx <span className="font-normal text-[#46506c]">(ixtiyoriy)</span></>} h={38} size={15.5} mode="numeric" value={sale ? spaced(sale) : ""} onChange={(value) => setSale(num(value))} />
          <div><span className="mb-[5px] block text-[13.500px] font-semibold">Toifa</span><button type="button" onClick={() => router.push("/m/p/60/3")} className="flex h-[40px] w-full items-center gap-[19px] rounded-[10px] border border-[#d5dff0] bg-white px-[15px] text-[15.500px]"><TeeIcon className="size-[23px]" />{draft.cat}<ChevronRight className="ml-auto size-[21px]" /></button></div>
        </div>
        <div className="mt-[16px] shrink-0 rounded-[12px] border border-[#cfe0fd] bg-[#e7f1ff] px-[15px] pb-[9px] pt-[10px]">
          <div className="flex items-center gap-[14px]"><Sparkles className="size-[21px] text-[#0a3cae]" strokeWidth={1.9} /><b className="text-[15.500px] font-semibold">AI tavsif yozdi</b><button type="button" onClick={() => setEdit(!edit)} className="ml-auto flex items-center gap-[7px] text-[14px] font-medium text-[#0a5cf0]"><Pencil className="size-[17px]" />{edit ? "Tayyor" : "Tahrirlash"}</button></div>
          {edit ? <textarea value={text} onChange={(event) => setText(event.target.value)} aria-label="Tavsif" rows={2} className="mt-[6px] w-full resize-none rounded-[8px] border border-[#9fc2ff] bg-white p-[6px] text-[14px] leading-[1.4] outline-none" /> : <p className="mt-[8px] text-[14.500px] leading-[1.42] text-[#1d2745]">{text}</p>}
        </div>
      </div>
      <Keypad h={48} onKey={(key) => setPrice(key === "x" ? Math.floor(price / 10) : Math.min(price * 10 + Number(key), 999999999))} />
    </Scr>
  );
}

export function ProductSizesPhone() {
  const router = useRouter();
  const { upsertProduct, newId, toast } = useApp();
  const [size, setSize] = useState("L");
  const [color, setColor] = useState("Bordo");
  const [extra, setExtra] = useState(0);
  const [stock, setStock] = useState<Record<string, number>>({ M: 12, L: 18, XL: 8 });
  const colors: [string, string][] = [["Bordo", "#6f1526"], ["Qora", "#17181b"], ["Krem", "#f1e0c4"], ["Ko‘k", "#123f80"], ["Yashil", "#0d6440"], ...(extra ? [["Kulrang", "#8d94a3"] as [string, string]] : [])];
  const total = Object.values(stock).reduce((sum, value) => sum + value, 0);
  function save() {
    upsertProduct({ id: newId("p"), name: draft.name, sku: `MD-${1200 + total}`, category: "Ko'ylaklar", group: "ayol", price: draft.price, salePrice: draft.sale, stock: total, active: true, image: ph("o-dress"), description: "Zamonaviy va nafis ko‘ylak.", sizes: Object.keys(stock), colors: colors.map(([name]) => name) });
    toast("success", "Mahsulot saqlandi");
    router.push("/m/p/59/1");
  }
  return (
    <Scr>
      <AddHead step={3} back="/m/p/60/2" />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[19px]">
        <Title size={25} className="mt-[13px] px-[3px]" sub={<span className="text-[14.500px]">Mavjud o‘lchamlar, ranglar va miqdorini belgilang.</span>}>O‘lcham va rang</Title>
        <b className="mt-[13px] px-[3px] text-[14.500px] font-semibold">O‘lchamlar</b>
        <div className="mt-[6px] flex shrink-0 gap-[8px]">{["XS", "S", "M", "L", "XL", "XXL"].map((item) => <button key={item} type="button" aria-pressed={size === item} onClick={() => { setSize(item); if (!(item in stock)) setStock({ ...stock, [item]: 1 }); }} className={cn("h-[41px] flex-1 rounded-[11px] border text-[15.500px] font-medium", size === item ? "border-transparent bg-primary text-white" : "border-[#dbe4f4] bg-white shadow-[0_2px_6px_rgba(40,80,170,0.06)]")}>{item}</button>)}</div>
        <b className="mt-[16px] px-[3px] text-[14.500px] font-semibold">Ranglar</b>
        <div className="mt-[7px] flex shrink-0 justify-between px-[3px] text-[12px] font-medium">
          {colors.map(([name, tone]) => <button key={name} type="button" aria-pressed={color === name} onClick={() => setColor(name)} className="flex w-[46px] flex-col items-center gap-[8px]"><span className="size-[38px] rounded-full" style={{ background: tone, boxShadow: color === name ? "0 0 0 3px #fff,0 0 0 5px #2a6fff" : "inset 0 0 0 1px rgba(0,0,0,.06)" }} />{name}</button>)}
          {extra ? null : <button type="button" onClick={() => setExtra(1)} className="flex w-[50px] flex-col items-center gap-[8px]"><span className="grid size-[38px] place-items-center rounded-full border border-[#dbe4f4] bg-white"><Plus className="size-[20px]" /></span>Qo‘shish</button>}
        </div>
        <b className="mt-[14px] px-[3px] text-[14.500px] font-semibold">Miqdor (zaxira)</b>
        <div className="mt-[5px] shrink-0">
          {Object.entries(stock).slice(0, 3).map(([name, value]) => <div key={name} className="flex h-[43px] items-center border-b border-[#e8eef8] text-[15.500px]"><span className="grid h-[38px] w-[59px] place-items-center rounded-[9px] bg-[#f0f4fc] font-medium">{name}</span><span className="ml-[23px] flex-1">{value} dona</span><span className="flex h-[32px] items-center rounded-full border border-[#d9e2f2] bg-white"><button type="button" aria-label={`${name} kamaytirish`} onClick={() => setStock({ ...stock, [name]: Math.max(0, value - 1) })} className="w-[39px] text-[20px]">−</button><span className="w-[48px] border-x border-[#e3eaf6] text-center font-medium">{value}</span><button type="button" aria-label={`${name} ko‘paytirish`} onClick={() => setStock({ ...stock, [name]: value + 1 })} className="w-[39px] text-[20px]">+</button></span></div>)}
        </div>
        <div className="mt-[18px] flex shrink-0 gap-[14px] rounded-[14px] border border-[#cfe0fd] bg-[#f4f8ff] p-[9px]">
          <Thumb src={ph("o-dress")} w={102} h={151} r={10} />
          <div className="relative flex-1 pt-[4px]"><span className="text-[15px]">Saytda ko‘rinishi</span><Link href="/s/moda-uz" aria-label="Saytda ochish" className="absolute right-[4px] top-[6px] text-[#0a5cf0]"><ExternalLink className="size-[21px]" /></Link><b className="mt-[10px] block text-[17px] font-semibold">{draft.name}</b><b className="mt-[9px] block text-[18px] text-[#0a4fe0]">{som(draft.sale)}</b><span className="mt-[3px] flex items-center justify-between text-[14px] text-[#5d6a89] line-through">{som(draft.price)}<span className="inline-flex h-[24px] items-center rounded-[8px] bg-[#f21c2b] px-[8px] text-[13px] font-bold text-white no-underline" style={{ textDecoration: "none" }}>−{Math.round((1 - draft.sale / draft.price) * 100)}%</span></span><span className="mt-[10px] flex gap-[9px]">{colors.slice(0, 5).map(([name, tone]) => <span key={name} className="size-[20px] rounded-full" style={{ background: tone, boxShadow: name === color ? "0 0 0 2px #fff,0 0 0 3.5px #2a6fff" : undefined }} />)}</span></div>
        </div>
        <Foot className="pb-[42px]"><Btn onClick={save} after={Check} h={53}>Saqlash</Btn></Foot>
      </div>
    </Scr>
  );
}

/* --------------------------------------------------------- 61 buyurtmalar */

type Sale = { id: string; who: string; count: number; total: number; pay: "click" | "payme" | "uzum"; time: string; image: string; state: "yangi" | "jarayonda" | "yolda" | "yakun" };
const sales: Sale[] = [
  { id: "10456", who: "Aziza Rahimova", count: 2, total: 780000, pay: "click", time: "14:25", image: ph("o-dress"), state: "yangi" },
  { id: "10455", who: "Sardor Ismoilov", count: 1, total: 1250000, pay: "payme", time: "13:47", image: ph("p-suit"), state: "yangi" },
  { id: "10454", who: "Kamola To‘xtayeva", count: 3, total: 1050000, pay: "click", time: "12:31", image: ph("o-hood"), state: "jarayonda" },
  { id: "10453", who: "Dilshoda Karimova", count: 1, total: 650000, pay: "uzum", time: "11:20", image: ph("o-bag"), state: "jarayonda" },
];
const payName = { click: "Click", payme: "Payme", uzum: "Uzum Pay" };
const saleTag = { yangi: ["blue", "Yangi"], jarayonda: ["amber", "Jarayonda"], yolda: ["blue", "Yo‘lda"], yakun: ["green", "Yakunlangan"] } as const;

export function OrdersList() {
  const [tab, setTab] = useState("all");
  const tabs: [string, string, string][] = [["yangi", "Yangi", "4"], ["jarayonda", "Jarayonda", "6"], ["yolda", "Yo‘lda", "3"], ["yakun", "Yakunlangan", ""]];
  const shown = tab === "all" ? sales : sales.filter((sale) => sale.state === tab);
  return (
    <Scr className="bg-[#f9fbff]">
      <ShopTop live bell />
      <Title size={25} className="mt-[4px] px-[17px]" right={<FindFilter />}><span className="flex items-center gap-[10px]">Buyurtmalar<span className="grid size-[27px] place-items-center rounded-full bg-[#e5202b] text-[16px] tracking-normal text-white">4</span></span></Title>
      <div className="scroll mt-[10px] flex shrink-0 gap-[8px] overflow-x-auto px-[14px] pb-[4px]">{tabs.map(([id, label, count], index) => { const on = tab === id || (tab === "all" && index === 0); return <button key={id} type="button" onClick={() => setTab(tab === id ? "all" : id)} className={cn("flex h-[36px] shrink-0 items-center gap-[7px] rounded-full border px-[12px] text-[13px] font-medium", on ? "border-transparent bg-primary text-white" : "border-[#e3eaf7] bg-white")}>{label}{count ? <span className={cn("grid size-[20px] place-items-center rounded-full text-[12px] font-semibold", on ? "bg-white text-[#0a4fd8]" : "bg-[#e4ebfa] text-[#1d2745]")}>{count}</span> : null}</button>; })}</div>
      <div className="scroll mt-[13px] flex min-h-0 flex-1 flex-col gap-[11px] px-[12px]">
        {shown.map((sale) => (
          <Link key={sale.id} href="/m/p/61/2" className={cn(card, "relative flex h-[121px] shrink-0 gap-[15px] overflow-hidden p-[10px] text-[14px] leading-[1.42]", sale.state === "yangi" && "border-l-[5px] !border-l-[#1769ff]")}>
            <Thumb src={sale.image} w={72} h={78} r={10} className={sale.state === "yangi" ? "" : "ml-[2px]"} />
            <span className="min-w-0 flex-1"><b className="block text-[16px] font-semibold">#{sale.id}</b>{sale.who}<span className="block">{sale.count} ta mahsulot</span><b className="block text-[16px]">{som(sale.total)}</b><span className="mt-[2px] flex items-center gap-[7px] text-[13px]"><PayDot id={sale.pay} />{payName[sale.pay]}</span></span>
            <span className="flex flex-col items-end justify-between pb-[5px] pt-[5px] text-[14px]">{sale.time}<Tag2 tone={saleTag[sale.state][0]} className="mb-[8px] !text-[14px]">{saleTag[sale.state][1]}</Tag2></span>
          </Link>
        ))}
        {shown.length ? null : <p className="py-[40px] text-center text-[15px] text-[#5d6a89]">Bu holatda buyurtma yo‘q</p>}
      </div>
      <Tabs active="orders" badge={4} />
    </Scr>
  );
}

export const CallRow = ({ phone }: { phone: string }) => <div className="flex shrink-0 gap-[12px]"><Btn href={`tel:${phone.replace(/\s/g, "")}`} h={42} size={16} icon={Phone}>Qo‘ng‘iroq</Btn><Btn href={`https://t.me/${phone.replace(/\s/g, "")}`} look="soft" h={42} size={16} icon={TelegramIcon}>Telegram</Btn></div>;

export function OrderDetail({ dim }: { dim?: boolean }) {
  const router = useRouter();
  const { orders, setOrderStatus, toast } = useApp();
  const order = orders.find((item) => item.number === "10456");
  const lines: { name: string; image: string; price: number; meta: React.ReactNode }[] = [
    { name: "Ko‘ylak Elegant", image: ph("o-dress"), price: 450000, meta: <>O‘lcham: M <span className="ml-[13px] size-[15px] rounded-full bg-[#6f1526]" />Rang: Bordo</> },
    { name: "Sumka Classic", image: ph("o-tan"), price: 330000, meta: <><span className="size-[15px] rounded-full bg-[#f1d9b5]" />Rang: Krem</> },
  ];
  const set = (status: "jarayonda" | "bekor") => { if (order) setOrderStatus(order.id, status); toast(status === "bekor" ? "info" : "success", status === "bekor" ? "Buyurtma bekor qilindi" : "Buyurtma qabul qilindi"); router.push(status === "bekor" ? "/m/p/61/1" : "/m/p/61/3"); };
  return (
    <Scr dim={dim}>
      <div className="phone-top relative flex h-[48px] shrink-0 items-center justify-center"><Round href="/m/p/61/1" label="Orqaga" flat className="!absolute left-[13px]"><ArrowLeft className="size-[23px]" strokeWidth={2.2} /></Round><b className="text-[19px] font-semibold tracking-[-0.04em]">Buyurtma #10456</b><Round href="/m/p/61/3" label="Yana" flat className="!absolute right-[13px]"><MoreHorizontal className="size-[25px]" /></Round></div>
      <div className="scroll flex min-h-0 flex-1 flex-col border-t border-[#e8eef8] px-[19px]">
        <div className="mt-[14px] flex shrink-0 items-center gap-[17px]"><span className="grid size-[61px] place-items-center rounded-full bg-[#d5e5ff] text-[24px] font-semibold text-[#0a52d6]">AR</span><span className="text-[16px] leading-[1.75]"><b className="block text-[18.500px] font-semibold">Aziza Rahimova</b>+998 91 234 56 78</span></div>
        <div className="mt-[14px]"><CallRow phone="+998 91 234 56 78" /></div>
        <b className="mt-[16px] border-t border-[#e8eef8] pt-[15px] text-[16.500px] font-semibold">Buyurtma tarkibi (2 ta)</b>
        {lines.map((line, index) => <div key={line.name} className={cn("flex h-[93px] shrink-0 items-center gap-[14px]", index === 0 && "border-b border-[#e8eef8]")}><Thumb src={line.image} w={76} h={76} r={10} /><span className="min-w-0 flex-1 text-[13px] leading-[1.5]"><b className="block text-[16.500px] font-semibold">{line.name}</b><span className="my-[2px] flex items-center gap-[4px] whitespace-nowrap">{line.meta}</span><b className="text-[16px]">{som(line.price)}</b></span><span className="rounded-[9px] bg-[#eef2fb] px-[10px] py-[6px] text-[14px]">1 dona</span></div>)}
        <div className="mt-[8px] flex shrink-0 items-start gap-[11px] border-t border-[#e8eef8] py-[14px] text-[13.500px] leading-[1.5]"><MapPin className="mt-[8px] size-[24px] shrink-0" strokeWidth={1.9} /><span className="flex-1 whitespace-nowrap"><b className="mb-[4px] block font-semibold">Yetkazib berish manzili</b>Toshkent sh., Yunusobod tumani,<br />Amir Temur ko‘chasi, 12-uy</span><a href="https://maps.google.com/?q=Toshkent+Yunusobod+Amir+Temur+12" target="_blank" rel="noreferrer" className="flex h-[59px] w-[92px] shrink-0 flex-col items-center justify-center gap-[5px] rounded-[11px] bg-[#e3eefe] text-[11.500px] tracking-[-0.03em] font-medium text-[#0a52d6]"><MapIcon className="size-[22px]" strokeWidth={1.9} />Xaritada ochish</a></div>
        <div className="flex h-[44px] shrink-0 items-center gap-[12px] border-t border-[#e8eef8] text-[16px]"><CreditCard className="size-[23px]" strokeWidth={1.9} /><span className="flex-1">To‘lov usuli</span><span className="flex items-center gap-[7px]"><PayDot id="click" />Click</span></div>
        <div className="flex h-[46px] shrink-0 items-center justify-between border-t border-[#e8eef8] text-[16.500px] font-medium">Jami summa<b className="text-[21px] tracking-[-0.04em]">780 000 so‘m</b></div>
        <Btn onClick={() => set("jarayonda")} icon={Check} h={49} size={19} className="mt-[11px]">Qabul qilish</Btn>
        <button type="button" onClick={() => set("bekor")} className="mb-[40px] mt-[16px] shrink-0 text-[18px] font-semibold text-[#e0202c]">Bekor qilish</button>
      </div>
    </Scr>
  );
}

export function OrderStatusSheet() {
  const router = useRouter();
  const { orders, setOrderStatus, toast } = useApp();
  const [step, setStep] = useState(1);
  const [tell, setTell] = useState(true);
  const steps = [["Yangi", "Buyurtma qabul qilindi"], ["Tayyorlanmoqda", "Buyurtma tayyorlanmoqda"], ["Yo‘lda", "Yetkazib berishga yuborildi"], ["Yetkazildi", "Buyurtma mijozga topshirildi"]];
  function save() {
    const order = orders.find((item) => item.number === "10456");
    if (order) setOrderStatus(order.id, (["yangi", "jarayonda", "yolda", "yakunlangan"] as const)[step]);
    toast("success", `Holat: ${steps[step][0]}`);
    router.push("/m/p/61/1");
  }
  return (
    <div className="relative h-full">
      <OrderDetail dim />
      <Veil />
      <Sheet top={157} title="Holatni o‘zgartirish" sub="Buyurtmaning joriy holatini yangilang." size={25} close="/m/p/61/2" className="phone">
        <div className="relative mt-[19px]">
          {steps.map(([label, text], index) => (
            <button key={label} type="button" aria-pressed={step === index} onClick={() => setStep(index)} className="relative flex h-[73px] w-full items-start text-left">
              {index < 3 ? <span className={cn("absolute left-[25px] top-[42px] h-[46px] w-[3px]", index < step ? "bg-[#178a36]" : "bg-[#c3cad8]")} /> : null}
              <span className="z-10 mt-[17px] grid w-[54px] place-items-center">{index < step ? <OkDot size={29} tone="#178a36" /> : <span className={cn("size-[29px] rounded-full border-[3px] bg-white", index === step ? "border-[#1769ff]" : "border-[#bcc4d4]")} />}</span>
              <span className={cn("flex h-[62px] flex-1 flex-col justify-center rounded-[11px] px-[16px] text-[15px] leading-[1.5]", index < step && "bg-[#e9faec]", index === step && "bg-[#e0ecff]")}><b className="text-[17px] font-semibold">{label}</b>{text}</span>
            </button>
          ))}
        </div>
        <div className="mt-[10px] flex shrink-0 items-center gap-[13px] border-t border-[#e8eef8] pt-[23px]"><span className="grid size-[43px] place-items-center rounded-full bg-[#dcebff] text-[#0a6be8]"><TelegramIcon className="size-[24px]" /></span><span className="flex-1 text-[16px] font-medium leading-[1.4]">Mijozga SMS/Telegram<br />xabar yuborish</span><Toggle on={tell} onChange={setTell} label="Mijozga xabar" w={55} /></div>
        <Foot className="pb-[59px]"><Btn onClick={save} after={Check} h={49} size={19}>Saqlash</Btn></Foot>
      </Sheet>
      <FadeHome />
    </div>
  );
}

/* ------------------------------------------------------------- 62 mijozlar */

const people = [
  { mark: "AR", name: "Aziza Rahimova", phone: "+998 91 234 56 78", orders: 5, sum: 2400000, tone: "bg-[#d5e8ff] text-[#0a5cd6]", kind: "doimiy" },
  { mark: "SI", name: "Sardor Ismoilov", phone: "+998 90 123 45 67", orders: 8, sum: 4950000, tone: "bg-[#e4dcff] text-[#5b2fd6]", kind: "doimiy" },
  { mark: "KT", name: "Kamola To‘xtayeva", phone: "+998 93 765 43 21", orders: 3, sum: 1180000, tone: "bg-[#cdf5e8] text-[#0b8a6a]", kind: "yangi" },
  { mark: "DK", name: "Dilshoda Karimova", phone: "+998 97 654 32 10", orders: 12, sum: 6750000, tone: "bg-[#fff0cc] text-[#7a4a00]", kind: "vip" },
  { mark: "AB", name: "Anvar Bektosh", phone: "+998 90 987 65 43", orders: 4, sum: 1960000, tone: "bg-[#e8ddff] text-[#5b12e0]", kind: "yangi" },
];
const Vip = () => <span className="inline-flex items-center gap-[6px]"><Crown className="size-[16px] text-[#c98a12]" fill="#f0b93a" strokeWidth={1.4} />VIP</span>;

export function CustomersPhone() {
  const [text, setText] = useState("");
  const [tab, setTab] = useState("all");
  const shown = people.filter((man) => (tab === "all" || man.kind === tab) && `${man.name} ${man.phone}`.toLowerCase().includes(text.toLowerCase()));
  return (
    <Scr className="bg-[#f9fbff]">
      <ShopTop live bell />
      <div className="relative flex min-h-0 flex-1 flex-col">
        <Title size={24} className="mt-[4px] px-[17px]" right={<FindFilter />}>Mijozlar (318)</Title>
        <Find value={text} onChange={setText} placeholder="Mijoz nomi yoki telefon bo‘yicha qidirish..." size={13} className="mx-[14px] mt-[9px]" />
        <ChipRow className="mt-[14px] px-[13px]" h={36} size={14.5} value={tab} onChange={setTab} items={[{ id: "all", label: "Hammasi" }, { id: "doimiy", label: "Doimiy" }, { id: "yangi", label: "Yangi" }, { id: "vip", label: <Vip /> }]} />
        <div className="scroll mt-[8px] flex min-h-0 flex-1 flex-col gap-[7px] px-[12px] pb-[14px]">
          {shown.map((man) => <Link key={man.mark} href="/m/p/62/2" className={cn(card, "flex h-[81px] shrink-0 items-center gap-[24px] px-[10px]")}><span className={cn("relative grid size-[61px] shrink-0 place-items-center rounded-full text-[22px] font-semibold", man.tone)}>{man.mark}{man.kind === "vip" ? <Crown className="absolute -right-[2px] -top-[4px] size-[20px] rotate-12 text-[#c98a12]" fill="#f0b93a" strokeWidth={1.4} /> : null}</span><span className="min-w-0 flex-1 whitespace-nowrap text-[14px] leading-[1.55]"><b className="flex items-center gap-[18px] text-[15.500px] font-semibold">{man.name}{man.kind === "vip" ? <Tag2 tone="amber" className="!h-[24px]"><Vip /></Tag2> : null}</b>{man.phone}<span className="flex items-center gap-[7px] text-[13px]"><BagIcon className="size-[17px]" />{man.orders} ta buyurtma • {som(man.sum)}</span></span><Arrow /></Link>)}
          {shown.length ? null : <p className="py-[40px] text-center text-[15px] text-[#5d6a89]">Mijoz topilmadi</p>}
        </div>
        <Link href="/m/p/62/3" aria-label="Mijoz qo‘shish" className="absolute bottom-[7px] right-[17px] z-10 grid size-[54px] place-items-center rounded-full bg-primary text-white shadow-[0_8px_20px_rgba(0,96,255,0.35)]"><Plus className="size-[26px]" /></Link>
      </div>
      <Tabs active="more" badge={4} />
    </Scr>
  );
}

export function CustomerProfile({ dim }: { dim?: boolean }) {
  const { toast, customers } = useApp();
  const [tab, setTab] = useState("orders");
  const history: [string, number, number, string, string, boolean][] = [["10456", 2, 780000, "10 Dek, 14:25", ph("o-dress"), true], ["10392", 1, 350000, "02 Dek, 11:17", ph("p-suit"), false], ["10311", 2, 670000, "25 Noy, 16:40", ph("o-bag"), false]];
  const note = customers[0]?.note;
  return (
    <Scr dim={dim}>
      <div className="phone-top relative flex h-[46px] shrink-0 items-center justify-center pt-[4px]"><Round href="/m/p/62/1" label="Orqaga" flat className="!absolute left-[13px]"><ArrowLeft className="size-[23px]" strokeWidth={2.2} /></Round><b className="text-[19px] font-semibold tracking-[-0.04em]">Mijoz profili</b><Round href="/m/p/62/3" label="Yana" flat className="!absolute right-[13px]"><MoreHorizontal className="size-[25px]" /></Round></div>
      <div className="scroll flex min-h-0 flex-1 flex-col border-t border-[#e8eef8] px-[15px]">
        <div className="mt-[12px] flex shrink-0 gap-[18px]"><span className="grid size-[76px] shrink-0 place-items-center rounded-full bg-[#d5e8ff] text-[28px] font-semibold text-[#0a5cd6]">AR</span><span className="min-w-0"><b className="block text-[19px] font-semibold tracking-[-0.035em]">Aziza Rahimova</b><button type="button" onClick={() => navigator.clipboard.writeText("+998912345678").then(() => toast("success", "Raqam nusxalandi"))} className="mt-[2px] flex items-center gap-[13px] text-[16.500px]">+998 91 234 56 78<Copy className="size-[18px]" /></button><span className="-ml-[12px] mt-[10px] flex gap-[6px]"><Tag2 tone="amber" className="!px-[8px]"><Vip /></Tag2><Tag2 tone="green" className="!px-[8px]">Doimiy mijoz</Tag2><Tag2 className="!px-[8px]"><TelegramTile size={16} />Telegram bor</Tag2></span></span></div>
        <div className="mt-[14px]"><CallRow phone="+998 91 234 56 78" /></div>
        <div className="mt-[17px] grid shrink-0 grid-cols-3 gap-[11px]">{([["5", "Buyurtma", BagIcon], ["2 400 000", "Jami summa", Coins], ["28 kun", "Oxirgi buyurtma", CalendarDays]] as [string, string, IconType][]).map(([value, label, Icon]) => <div key={label} className={cn(card, "flex h-[87px] flex-col items-center justify-center text-[12.500px]")}><Icon className="mb-[5px] size-[21px] text-[#0a5cf0]" strokeWidth={1.9} /><b className="text-[17px] leading-[1.3]">{value}</b>{label}</div>)}</div>
        <div className="mt-[25px] flex shrink-0 justify-between gap-[9px]">{([["orders", "Buyurtmalar", BagIcon], ["notes", "Eslatmalar", Bell], ["info", "Ma’lumot", User]] as [string, string, IconType][]).map(([id, label, Icon]) => <button key={id} type="button" onClick={() => setTab(id)} className={cn("flex h-[39px] flex-1 items-center justify-center gap-[8px] whitespace-nowrap rounded-[11px] text-[14px] font-medium", tab === id ? "bg-primary text-white" : card)}><Icon className="size-[18px]" strokeWidth={2} />{label}</button>)}</div>
        {tab === "orders" ? <>
          <b className="mt-[20px] shrink-0 text-[18.500px] font-semibold tracking-[-0.035em]">Buyurtmalar tarixi</b>
          <div className="relative mt-[9px] flex flex-col gap-[9px] pb-[40px]">
            <span className="absolute bottom-[30px] left-[10px] top-[32px] w-px bg-[#d3dceb]" />
            {history.map(([id, count, sum, when, image, fresh]) => <Link key={id} href="/m/p/61/2" className="flex h-[84px] shrink-0 items-center"><span className={cn("relative size-[17px] shrink-0 rounded-full border-[2px]", fresh ? "ml-[2px] border-[#1769ff] bg-[#1769ff]" : "ml-[2px] border-[#c3cad8] bg-white")} /><span className={cn(card, "ml-[12px] flex h-full flex-1 items-center gap-[15px] px-[8px] text-[14.500px] leading-[1.5]")}><Thumb src={image} w={68} h={66} r={9} /><span className="flex-1"><b className="block text-[16px] font-semibold">#{id}</b>{count} ta mahsulot<b className="block text-[16px]">{som(sum)}</b></span><span className="flex h-full flex-col items-end justify-between py-[12px]">{when}<Tag2 tone={fresh ? "blue" : "green"} className="!text-[14px]">{fresh ? "Yangi" : "Yakunlangan"}</Tag2></span></span></Link>)}
          </div>
        </> : tab === "notes" ? <div className="mt-[18px]"><p className={cn(card, "p-[14px] text-[15px]")}>{note || "Qora rang yoqadi, L o‘lcham"}</p><Btn href="/m/p/62/3" icon={Plus} look="line" h={46} className="mt-[12px]">Eslatma qo‘shish</Btn></div> : <dl className={cn(card, "mt-[18px] grid grid-cols-[auto_1fr] gap-x-[18px] gap-y-[10px] p-[15px] text-[15px]")}><dt className="text-[#5d6a89]">Manzil</dt><dd>Toshkent sh., Yunusobod</dd><dt className="text-[#5d6a89]">Tug‘ilgan kun</dt><dd>14 May</dd><dt className="text-[#5d6a89]">Manba</dt><dd>Telegram</dd></dl>}
      </div>
    </Scr>
  );
}

export function NoteSheet() {
  const router = useRouter();
  const { customers, setCustomerNote, toast } = useApp();
  const [text, setText] = useState("Qora rang yoqadi, L o‘lcham");
  const [remind, setRemind] = useState(true);
  const [day, setDay] = useState("2026-05-14");
  const months = ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"];
  return (
    <div className="relative h-full">
      <CustomerProfile dim />
      <Veil />
      <Sheet top={297} title="Eslatma qo‘shish" sub="Mijoz haqida muhim eslatma qo‘shing." size={25} close="/m/p/62/2" className="phone">
        <label className="mt-[14px] block h-[131px] shrink-0 rounded-[13px] border-[1.800px] border-[#1769ff] bg-white px-[15px] pt-[12px]"><span className="flex items-center gap-[12px] text-[15px] text-[#46506c]"><NotebookPen className="size-[21px]" strokeWidth={1.7} />Eslatma matni</span><textarea value={text} maxLength={200} onChange={(event) => setText(event.target.value)} className="mt-[6px] h-[54px] w-full resize-none bg-transparent text-[16.500px] outline-none" /><span className="block text-right text-[14px] text-[#46506c]">{text.length} / 200</span></label>
        <div className="mt-[22px] flex shrink-0 items-center gap-[12px]"><Tile icon={CalendarDays} size={41} /><span className="flex-1 whitespace-nowrap text-[12.500px] tracking-[-0.03em] leading-[1.55] text-[#36415f]"><b className="block text-[16px] font-semibold text-[#0b1233]">Tug‘ilgan kunini eslatish</b>Tug‘ilgan kunlarda tabrik xabari yuborish.</span><Toggle on={remind} onChange={setRemind} label="Tug‘ilgan kun" w={53} /></div>
        <label className={cn(card, "relative mt-[19px] flex h-[47px] shrink-0 cursor-pointer items-center gap-[19px] px-[14px] text-[16px]")}><CalendarDays className="size-[22px]" strokeWidth={1.8} /><span className="flex-1">Tug‘ilgan sana</span><b className="font-semibold">{Number(day.slice(8))} {months[Number(day.slice(5, 7)) - 1]}</b><Arrow /><input type="date" value={day} onChange={(event) => event.target.value && setDay(event.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Tug‘ilgan sana" /></label>
        <Foot className="pb-[54px]"><Btn after={Check} h={49} size={19} onClick={() => { if (customers[0]) setCustomerNote(customers[0].id, text); toast("success", "Eslatma saqlandi"); router.push("/m/p/62/2"); }}>Saqlash</Btn></Foot>
      </Sheet>
      <FadeHome />
    </div>
  );
}

/* ----------------------------------------------------------- 63 statistika */

const periods = [{ id: "1", label: "Bugun" }, { id: "7", label: "7 kun" }, { id: "30", label: "30 kun" }];
const Up = ({ children, icon: Icon = ArrowUp }: { children: React.ReactNode; icon?: IconType }) => <span className="inline-flex h-[26px] items-center gap-[5px] whitespace-nowrap rounded-[8px] bg-[#e0f8e5] px-[8px] text-[13.500px] font-medium text-[#0c7a34]"><Icon className="size-[14px]" strokeWidth={2.2} />{children}</span>;

export function StatsPhone() {
  const [period, setPeriod] = useState("1");
  const data: Record<string, { sum: number; before: string; up: string; points: number[]; ticks: string[]; max: number; cards: string[]; ups: string[] }> = {
    "1": { sum: 12450000, before: "Kecha: 10 550 000 so‘m", up: "+18%", points: [2.2, 3.9, 3.8, 6.9, 6, 9.6, 8, 12, 11.5, 14.2], ticks: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"], max: 15, cards: ["24", "1 860", "1,29%", "518 750 so‘m"], ups: ["+20%", "+14%", "+0,28 pp", "+6%"] },
    "7": { sum: 78300000, before: "O‘tgan hafta: 70 540 000 so‘m", up: "+11%", points: [9, 10, 8.5, 11, 12.8, 13.4, 12.4], ticks: ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"], max: 15, cards: ["151", "12 040", "1,25%", "518 540 so‘m"], ups: ["+9%", "+7%", "+0,03 pp", "+2%"] },
    "30": { sum: 318600000, before: "O‘tgan oy: 277 040 000 so‘m", up: "+15%", points: [62, 70, 78, 84], ticks: ["1-hafta", "2-hafta", "3-hafta", "4-hafta"], max: 100, cards: ["612", "48 900", "1,25%", "520 580 so‘m"], ups: ["+13%", "+12%", "+0,01 pp", "+2%"] },
  };
  const now = data[period];
  const xy = now.points.map((value, index) => [index * (290 / (now.points.length - 1)), 118 - value / now.max * 112] as const);
  const line = xy.map(([x, y], index) => { if (!index) return `M${x} ${y}`; const [px, py] = xy[index - 1]; const mid = (px + x) / 2; return `C${mid} ${py} ${mid} ${y} ${x} ${y}`; }).join("");
  const cards: [string, IconType][] = [["Buyurtmalar", ShoppingCart], ["Tashriflar", Users], ["Konversiya", Percent], ["O‘rtacha chek", Coins]];
  return (
    <Scr className="bg-[#f9fbff]">
      <ShopTop live bell />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[16px]">
        <Title size={24} className="mt-[8px]">Statistika</Title>
        <Seg className="mt-[13px] !bg-white" h={39} size={16} value={period} onChange={setPeriod} items={periods} />
        <div className={cn(card, "mt-[16px] shrink-0 px-[13px] pb-[10px] pt-[13px]")}>
          <span className="text-[16px] font-medium">Daromad</span>
          <div className="flex items-center justify-between"><b className="text-[27px] leading-[1.25] tracking-[-0.045em]">{som(now.sum)}</b><Up icon={TrendingUp}>{now.up}</Up></div>
          <span className="text-[15px] text-[#46506c]">{now.before}</span>
          <div className="mt-[10px] flex text-[12px] text-[#46506c]">
            <div className="flex h-[133px] w-[34px] flex-col justify-between text-right">{[5, 4, 3, 2, 1, 0].map((step) => <span key={step} className="pr-[6px] leading-[1]">{step ? `${now.max / 5 * step}M` : 0}</span>)}</div>
            <div className="flex-1"><svg viewBox="-4 -2 300 126" className="h-[133px] w-full overflow-visible" role="img" aria-label="Daromad grafigi"><defs><linearGradient id="st63" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c7dff" stopOpacity="0.38" /><stop offset="1" stopColor="#1c7dff" stopOpacity="0.02" /></linearGradient></defs>{[6, 28.4, 50.8, 73.2, 95.6, 118].map((y) => <path key={y} d={`M-4 ${y}H296`} stroke="#e7ecf6" />)}<path d={`${line}V118H0z`} fill="url(#st63)" /><path d={line} fill="none" stroke="#1769ff" strokeWidth="2.600" strokeLinejoin="round" /><circle cx={xy.at(-1)![0]} cy={xy.at(-1)![1]} r="6" fill="#1769ff" stroke="#fff" strokeWidth="3" /></svg><div className="mt-[6px] flex justify-between pr-[2px]">{now.ticks.map((tick) => <span key={tick}>{tick}</span>)}</div></div>
          </div>
        </div>
        <div className="mt-[12px] grid shrink-0 grid-cols-2 gap-[11px] pb-[12px]">
          {cards.map(([label, Icon], index) => <div key={label} className={cn(card, "px-[12px] pb-[10px] pt-[10px]", index < 2 ? "h-[84px]" : "h-[110px]")}><span className="flex items-center gap-[10px] whitespace-nowrap text-[15px]"><Tile icon={Icon} size={27} className="!rounded-[8px]" />{label}</span><div className={cn("mt-[6px] flex items-center justify-between gap-[4px]", index === 3 && "flex-wrap")}><b className="whitespace-nowrap text-[21px] tracking-[-0.045em]">{now.cards[index]}</b><span className={index === 3 ? "ml-auto" : ""}><Up>{now.ups[index]}</Up></span></div></div>)}
        </div>
      </div>
      <Tabs active="more" badge={4} />
    </Scr>
  );
}

export function TopProducts() {
  const [period, setPeriod] = useState("1");
  const scale = { "1": 1, "7": 6, "30": 24 }[period as "1"]!;
  const rows: [string, number, number, string][] = [["Ko‘ylak Elegant", 18, 36, ph("o-dress")], ["Kostyum Classic", 12, 24, ph("p-suit")], ["Sumka Luxury", 8, 16, ph("o-bag")], ["Hoodie Basic", 6, 12, ph("o-hood")], ["Krossovka Urban", 4, 8, ph("a-shoe")]];
  return (
    <Scr className="bg-[#f9fbff]">
      <ShopTop live bell />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[15px]">
        <Title size={24} className="mt-[8px]" sub="Tanlangan davrda eng ko‘p sotilgan mahsulotlar.">Eng ko‘p sotilgan</Title>
        <Seg className="mt-[16px] !bg-white" h={39} size={16} value={period} onChange={setPeriod} items={periods} />
        <div className="mt-[19px] flex flex-col gap-[6px]">
          {rows.map(([name, count, share, image], index) => <Link key={name} href="/m/p/59/1" className="flex h-[82px] shrink-0 items-center gap-[10px]"><span className={cn("relative grid size-[29px] shrink-0 place-items-center rounded-full text-[15px] font-bold", index === 0 ? "bg-[#ffc72e] text-[#8a5300]" : index === 2 ? "bg-[#f0a45e] text-[#6b3200]" : "bg-[#e6ecf8]")}>{index + 1}{index < 3 ? <Crown className="absolute -top-[11px] size-[15px]" style={{ color: ["#c98a12", "#8a97b0", "#b5652a"][index] }} fill={["#ffd65c", "#c9d2e2", "#f0a45e"][index]} strokeWidth={1.5} /> : null}</span><Thumb src={image} w={75} h={72} r={10} /><span className="min-w-0 flex-1 text-[14px] leading-[1.6]"><b className="block text-[16px] font-semibold">{name}</b><span className="flex justify-between">{count * scale} ta sotilgan<b className="font-medium">{share}%</b></span><Bar value={[52, 33, 20, 15, 10][index]} h={11} className="mt-[4px]" /></span><Arrow /></Link>)}
        </div>
      </div>
      <Tabs active="more" badge={4} />
    </Scr>
  );
}

export function SourcesPhone() {
  const [period, setPeriod] = useState("1");
  const visits = { "1": 1860, "7": 12040, "30": 48900 }[period as "1"]!;
  const rows: [string, number, React.ReactNode][] = [["Instagram", 48, <InstaTile key="i" size={25} />], ["Telegram", 26, <TelegramTile key="t" size={25} />], ["Google", 16, <GoogleIcon key="g" className="size-[24px]" />], ["To‘g‘ridan-to‘g‘ri", 10, <Link2 key="l" className="size-[23px] text-[#0a5cf0]" />]];
  return (
    <Scr className="bg-[#f9fbff]">
      <ShopTop live bell />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[14px]">
        <Title size={24} className="mt-[10px] px-[3px]" sub="Saytingizga tashrif buyuruvchilar manbalari.">Mijozlar qayerdan keladi</Title>
        <Seg className="mt-[18px] !bg-white" h={39} size={16} value={period} onChange={setPeriod} items={periods} />
        <div className="mt-[55px] flex shrink-0 items-center gap-[13px]">
          <div className="relative grid size-[168px] shrink-0 place-items-center rounded-full" style={{ background: "conic-gradient(#f0327d 0 18%,#8a30e0 40%,#5a35f0 48%,#1b6dff 48% 60%,#0a5cff 74%,#ffc21a 74% 90%,#b3bccd 90%)" }}><span className="grid size-[104px] place-items-center rounded-full bg-white text-center text-[14px] leading-[1.3]"><span><b className="block text-[23px] tracking-[-0.04em]">{spaced(visits)}</b>tashrif</span></span></div>
          <div className="flex min-w-0 flex-1 flex-col gap-[6px]">{rows.map(([name, share, icon]) => <div key={name} className={cn(card, "flex h-[37px] items-center gap-[10px] whitespace-nowrap px-[8px] text-[14px] !shadow-none")}><span className="grid w-[26px] place-items-center">{icon}</span><span className="flex-1 tracking-[-0.03em]">{name}</span><b className="font-semibold">{share}%</b></div>)}</div>
        </div>
        <div className="mt-[68px] flex shrink-0 items-center gap-[16px] rounded-[13px] border border-[#d0f2d8] bg-[#e9faed] p-[16px]"><span className="grid size-[66px] shrink-0 place-items-center rounded-[14px] bg-[#cff3d8] text-[#0f7a3a]"><Lightbulb className="size-[38px]" strokeWidth={1.7} /></span><b className="text-[18px] font-semibold leading-[1.42]">Ko‘p mijoz Instagramdan kelyapti — bio’ga sayt havolasini qo‘ying.</b></div>
      </div>
      <Tabs active="more" badge={4} />
    </Scr>
  );
}

/* ------------------------------------------------------------ 64 chop etish */

const siteUrl = "https://moda-uz.saytstudio.uz";
export function useCopy() {
  const { toast } = useApp();
  return (value: string) => navigator.clipboard.writeText(value).then(() => toast("success", "Nusxalandi"), () => toast("info", value));
}

export function PublishPhone() {
  const router = useRouter();
  const { publish, toast } = useApp();
  const [slug, setSlug] = useState("moda-uz");
  const [hours, setHours] = useState(false);
  const good = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/.test(slug);
  const rows: [string, string, IconType][] = [["Logo", "Saytingiz uchun logo yuklangan", ImageIcon], ["Telefon", "+998 91 234 56 78", Phone], ["Mahsulotlar", "12 ta mahsulot qo‘shilgan", Box], ["Ish vaqti", hours ? "Dush–Yak, 09:00 – 20:00" : "Ish vaqti yozilmagan", Clock]];
  return (
    <Scr>
      <ShopTop live bell />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[12px]">
        <Title size={26} className="mt-[17px] px-[5px]" sub="Saytingizni internetda e’lon qiling.">Chop etish</Title>
        <div className="mt-[25px] flex shrink-0 items-center gap-[8px] px-[5px]"><label className={cn("flex h-[47px] min-w-0 flex-1 items-center overflow-hidden rounded-[11px] border bg-white text-[17px]", good ? "border-[#c3d4f0]" : "border-[#e0202c]")}><input value={slug} onChange={(event) => setSlug(event.target.value.toLowerCase())} aria-label="Sayt manzili" className="h-full min-w-0 flex-1 px-[16px] font-semibold outline-none" /><span className="grid h-full place-items-center bg-[#e6effe] px-[13px] text-[16px] text-[#36415f]">.saytstudio.uz</span></label><Tag2 tone={good ? "green" : "red"} className="!h-[37px] !text-[15.500px]">{good ? <>Bo‘sh <Check className="size-[15px]" strokeWidth={2.6} /></> : "Xato"}</Tag2></div>
        <div className={cn(card, "mt-[24px] shrink-0 px-[17px]")}>
          {rows.map(([label, text, icon], index) => { const done = index < 3 || hours; return <div key={label} className={cn("flex items-center gap-[17px] border-t border-[#e8eef8] first:border-0", index === 3 ? "h-[89px]" : "h-[80px]")}><Tile icon={icon} tone={done ? "green" : "amber"} size={55} /><span className="min-w-0 flex-1 whitespace-nowrap text-[14px] leading-[1.6] text-[#36415f]"><b className="block text-[17px] font-semibold text-[#0b1233]">{label}</b>{text}</span>{done ? <OkDot size={26} /> : <button type="button" onClick={() => { setHours(true); toast("success", "Ish vaqti qo‘shildi"); }} className="h-[35px] rounded-full border border-[#f7c98a] bg-[#fff6e6] px-[14px] text-[15px] font-medium text-[#c05a00]">Qo‘shish</button>}</div>; })}
        </div>
        <Btn icon={Rocket} disabled={!good} h={49} size={18} className="mt-auto mb-[26px]" onClick={() => { publish(slug); toast("success", "Sayt chop etildi"); router.push("/m/p/64/2"); }}>Chop etish</Btn>
      </div>
      <Tabs active="site" badge={4} />
    </Scr>
  );
}

export function SuccessPhone() {
  const copy = useCopy();
  const [qr, setQr] = useState(false);
  const share: [string, React.ReactNode, string][] = [["Telegram", <TelegramTile key="t" size={36} />, `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}`], ["Instagram", <InstaTile key="i" size={36} />, "https://www.instagram.com/"], ["WhatsApp", <WhatsTile key="w" size={36} />, `https://wa.me/?text=${encodeURIComponent(siteUrl)}`]];
  return (
    <Scr>
      <ShopTop live bell />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[18px]">
        <div className="relative mx-auto mt-[27px] h-[86px] w-[224px] shrink-0"><svg viewBox="0 0 224 86" className="absolute inset-0 size-full" fill="none" stroke="#1fb14a" strokeWidth="4" strokeLinecap="round" aria-hidden><path d="m29 4 12 10M6 24l14 5M14 46l14-1M5 66l12-5M32 72l9-9M195 4l-12 10M218 24l-14 5M210 46l-14-1M219 66l-12-5M192 72l-9-9" /></svg><span className="absolute left-1/2 top-0 grid size-[84px] -translate-x-1/2 place-items-center rounded-[21px] bg-[linear-gradient(160deg,#35cf5c,#109a35)] text-white shadow-[0_8px_20px_rgba(20,160,60,0.3)]"><Check className="size-[58px]" strokeWidth={2.6} /></span></div>
        <h1 className="mt-[13px] text-center text-[33px] font-bold tracking-[-0.05em]">Saytingiz internetda!</h1>
        <p className="mt-[4px] text-center text-[16.500px] leading-[1.3] text-[#46506c]">Tabriklaymiz! Saytingiz muvaffaqiyatli<br />ishga tushirildi.</p>
        <div className={cn(card, "mt-[22px] flex h-[50px] shrink-0 items-center gap-[8px] px-[10px] text-[14.500px] tracking-[-0.03em]")}><Link2 className="size-[22px] shrink-0" strokeWidth={1.8} /><span className="min-w-0 flex-1 truncate">{siteUrl}</span><button type="button" onClick={() => copy(siteUrl)} className="flex shrink-0 items-center gap-[6px] text-[14px] font-medium text-[#0a5cf0]"><Copy className="size-[19px]" />Nusxa olish</button></div>
        <div className="mt-[19px] flex shrink-0 gap-[11px]"><Btn href="/s/moda-uz" h={46} size={17} after={ExternalLink}>Ochish</Btn><Btn look="soft" h={46} size={17} icon={Share2} onClick={() => (navigator.share ? navigator.share({ url: siteUrl }).catch(() => undefined) : copy(siteUrl))}>Ulashish</Btn></div>
        <b className="mt-[26px] text-[16px] font-semibold">Tez ulashish</b>
        <div className="mt-[8px] grid shrink-0 grid-cols-4 gap-[12px] text-center text-[14px] font-medium">{share.map(([label, icon, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" className={cn(card, "flex h-[86px] flex-col items-center justify-center gap-[9px]")}>{icon}{label}</a>)}<button type="button" onClick={() => setQr(true)} className={cn(card, "flex h-[86px] flex-col items-center justify-center gap-[9px]")}><QrCode className="size-[36px]" strokeWidth={1.8} />QR-kod</button></div>
        <div className="mt-[22px] flex shrink-0 items-center gap-[16px] rounded-[13px] bg-[#e5f8e8] px-[19px] py-[12px]"><Rocket className="size-[42px] shrink-0 text-[#178a3c]" strokeWidth={1.6} /><span className="whitespace-nowrap text-[13.500px] leading-[1.45] text-[#1d2745]"><b className="block text-[16px] font-semibold">Keyingi qadam</b>Ko‘proq xaridor jalb qilish uchun saytingiz<br />havolasini ijtimoiy tarmoqlarda ulashing.</span></div>
      </div>
      {qr ? <div role="dialog" aria-label="QR-kod" className="absolute inset-0 z-50 grid place-items-center bg-[#0b1020]/45" onClick={() => setQr(false)}><div className="rounded-[20px] bg-white p-[24px] text-center text-[14px]"><QRCodeSVG value={siteUrl} size={210} /><p className="mt-[12px] font-medium">Telefon kamerasini tuting</p></div></div> : null}
      <Tabs active="site" badge={4} />
    </Scr>
  );
}

const CopyBtn = ({ value }: { value: string }) => {
  const copy = useCopy();
  return <button type="button" onClick={() => copy(value)} className="flex h-[40px] shrink-0 items-center gap-[9px] rounded-[10px] bg-[#e7f0ff] px-[13px] text-[14px] font-medium text-[#0a52d6]"><Copy className="size-[19px]" />Nusxa olish</button>;
};

export function DomainPhone() {
  const copy = useCopy();
  const { setDomain } = useApp();
  const [domain, setName] = useState("modauz.uz");
  const steps = [["Domenni xarid qiling", "Istalgan provayderda (uzum.com, reg.uz va h.k.)."], ["DNS yozuvlarini qo‘shing", "Domen boshqaruv panelida quyidagi yozuvlarni kiriting."], ["Tekshirishni kuting", "Sozlamalar 5–30 daqiqada faollashadi."]];
  return (
    <Scr>
      <div className="scroll flex min-h-0 flex-1 flex-col px-[14px]">
        <div className="phone-top mt-[1px] flex shrink-0 gap-[10px]"><Round href="/m/p/64/1" label="Orqaga" flat className="-ml-[4px]"><ArrowLeft className="size-[22px]" strokeWidth={2.2} /></Round><Title size={21} className="mt-[7px]" sub={<span className="text-[14.500px]">Saytingizga o‘z domen nomingizni ulang.</span>}>O‘z domeningiz</Title></div>
        <label className="mt-[17px] flex h-[44px] shrink-0 items-center gap-[14px] rounded-[11px] border border-[#c3d4f0] bg-white px-[16px]"><Globe className="size-[24px]" strokeWidth={1.8} /><input value={domain} onChange={(event) => setName(event.target.value.toLowerCase())} onBlur={() => setDomain(domain, "pending")} aria-label="Domen" className="min-w-0 flex-1 text-[17px] font-medium outline-none" /></label>
        <div className="relative mt-[13px] shrink-0 pl-[6px]"><span className="absolute left-[21px] top-[20px] h-[96px] w-px bg-[#c9d6ee]" />{steps.map(([label, text], index) => <div key={label} className="relative flex h-[49px] gap-[16px]"><span className={cn("mt-[6px] grid size-[30px] shrink-0 place-items-center rounded-full text-[16px] font-medium text-white", index === 2 ? "bg-[#7d86a3]" : "bg-[#0a63ff]")}>{index + 1}</span><span className="whitespace-nowrap text-[12.500px] leading-[1.6] tracking-[-0.035em] text-[#36415f]"><b className="block text-[15.500px] font-semibold text-[#0b1233]">{label}</b>{text}</span></div>)}</div>
        <div className={cn(card, "mt-[15px] flex h-[68px] shrink-0 items-center justify-between px-[12px]")}><span className="text-[14px]"><Tag2 className="!h-[25px] !px-[16px] font-bold">A</Tag2><span className="ml-[10px]">yozuvi</span><b className="mt-[3px] block pl-[5px] text-[16px] font-medium">76.76.21.21</b></span><CopyBtn value="76.76.21.21" /></div>
        <div className={cn(card, "mt-[10px] flex h-[71px] shrink-0 items-center justify-between px-[12px]")}><span className="min-w-0 text-[14px]"><Tag2 className="!h-[25px] font-bold">CNAME</Tag2><span className="ml-[10px]">yozuvi</span><b className="mt-[4px] block truncate pl-[5px] text-[14.500px] font-medium">www → cname.saytstudio.uz</b></span><CopyBtn value="cname.saytstudio.uz" /></div>
        <div className="mt-[21px] flex h-[93px] shrink-0 items-center gap-[21px] rounded-[13px] bg-[#e0ebff] px-[23px]"><Loader className="size-[35px] shrink-0 animate-spin text-[#0a63ff] [animation-duration:2.4s]" strokeWidth={2.2} /><span className="text-[14px] leading-[1.45] text-[#1d2745]"><b className="block text-[16.500px] font-semibold">Tekshirilmoqda...</b>DNS sozlamalari tekshirilmoqda.<br />Bu odatda 5–30 daqiqa vaqt oladi.</span></div>
        <div className="mt-[18px] flex h-[66px] shrink-0 items-center gap-[18px] rounded-[13px] bg-[#e5f8e8] px-[21px]"><LockKeyhole className="size-[32px] shrink-0 text-[#178a3c]" strokeWidth={1.8} /><span className="whitespace-nowrap text-[13.500px] leading-[1.55] text-[#1d2745]"><b className="block text-[16px] font-semibold">https avtomatik ulanadi</b>SSL sertifikat avtomatik ravishda faollashadi.</span></div>
      </div>
      <Tabs active="site" badge={4} />
    </Scr>
  );
}
