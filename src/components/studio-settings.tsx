"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  Globe,
  Home,
  Image as ImageIcon,
  Info,
  Languages,
  Link2,
  MapPin,
  Minus,
  Phone,
  Plus,
  Search,
  Send,
  Settings,
  Truck,
  Upload,
  X,
  type LucideIcon,
} from "lucide-react";
import { BagIcon } from "./icons";
import { ClassicFrame, field, Panel } from "./studio-canvas";
import { Label, Tick } from "./studio-pages";
import { Switch } from "./ui";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const days = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"];
const tabs: [string, LucideIcon, string][] = [
  ["Umumiy", Home, "Saytingizning asosiy ma'lumotlarini sozlang."],
  ["Aloqa", Phone, "Mijozlar siz bilan bog'lanadigan kontaktlar."],
  ["Yetkazib berish", Truck, "Yetkazib berish hududi, narxi va muddati."],
  ["To'lov", CreditCard, "Saytda qabul qilinadigan to'lov usullari."],
  ["Telegram bildirishnoma", Send, "Yangi buyurtmalar Telegram'ga keladi."],
  ["Tillar", Languages, "Saytda ko'rsatiladigan tillarni tanlang."],
  ["SEO", Search, "Google qidiruvida chiqadigan ma'lumotlar."],
  ["Domen", Globe, "Saytingiz manzili."],
];
const contacts = [["Telefon", "+998 90 123 45 67"], ["Telegram", "@modauz"], ["Instagram", "@modauz.uz"], ["Elektron pochta", "info@modauz.uz"]];
const delivery = [["Toshkent shahri bo'ylab narx", "25 000 so'm"], ["Viloyatlarga narx", "40 000 so'm"], ["Bepul yetkazish (shu summadan)", "500 000 so'm"], ["Yetkazish muddati", "1–3 kun"]];
const block = "rounded-[10px] border border-line/60 bg-white";

function Flag({ code }: { code: "uz" | "ru" }) {
  const stripes = code === "uz" ? ["#0099b5", "#ffffff", "#1eb53a"] : ["#ffffff", "#0039a6", "#d52b1e"];
  return (
    <svg viewBox="0 0 20 14" className="h-[14px] w-[20px] rounded-[2px]">
      {stripes.map((color, index) => <rect key={color} y={index * 4.67} width="20" height="4.7" fill={color} />)}
      {code === "uz" ? <path stroke="#ce1126" strokeWidth=".6" d="M0 4.700h20M0 9.300h20" /> : null}
    </svg>
  );
}

function SubHead({ icon: Icon, title, text, blue }: { icon: LucideIcon; title: string; text: string; blue?: boolean }) {
  return (
    <div className="flex items-center gap-[12px]">
      <Icon className={cn("size-[23px]", blue ? "text-primary" : "text-ink")} strokeWidth={1.6} />
      <div className="tracking-[-0.04em]">
        <div className="text-[14.5px] font-bold leading-tight text-ink">{title}</div>
        <div className="text-[12px] leading-tight text-body">{text}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 20 */

export function SettingsScreen({ domain }: { domain?: React.ReactNode }) {
  const { toast } = useApp();
  const [tab, setTab] = useState("Umumiy");
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("ModaUZ");
  const [langs, setLangs] = useState({ uz: true, ru: true });
  const [hours, setHours] = useState(days.map((_, index) => ({ on: index < 6, from: index === 5 ? "10:00" : "09:00", to: index === 5 ? "18:00" : "20:00" })));
  const [address, setAddress] = useState("Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi, 88-uy");
  const [icon, setIcon] = useState<string | null>("");
  const [zoom, setZoom] = useState(1);
  const [pay, setPay] = useState<Record<string, boolean>>({ Click: true, Payme: true, Uzum: true, "Naqd pul": true });
  const [tg, setTg] = useState<Record<string, boolean>>({ "Yangi buyurtma": true, "To'lov qabul qilindi": true, "Mahsulot tugayapti": false });
  const current = tabs.find((item) => item[0] === tab) ?? tabs[0];
  const CurrentIcon = current[1];
  const dirty = () => setSaved(false);
  const save = () => {
    setSaved(true);
    toast("success", "O'zgarishlar saqlandi");
  };
  const patchDay = (index: number, next: Partial<(typeof hours)[number]>) => {
    dirty();
    setHours((list) => list.map((item, at) => (at === index ? { ...item, ...next } : item)));
  };
  const loadIcon = (file?: File) => {
    if (!file) return;
    if (file.size > 1048576) {
      toast("error", "Fayl 1 MB dan katta");
      return;
    }
    dirty();
    setIcon(URL.createObjectURL(file));
  };

  const languages = (
    <div className={cn(block, "px-[8px] pb-[9px] pt-[6px]")}>
      <SubHead icon={Languages} title="Tillar" text="Saytda ko'rsatiladigan tillarni tanlang." />
      <div className="mt-[8px] grid gap-[6px] sm:grid-cols-2">
        {([["uz", "O'zbek"], ["ru", "Русский"]] as const).map(([code, label]) => (
          <div key={code} className="flex h-[32px] items-center gap-[16px] rounded-[7px] border border-line px-[8px] text-[13px] tracking-[-0.03em] text-ink">
            <Tick size={16} label={label} on={langs[code]} onChange={() => { dirty(); setLangs((old) => ({ ...old, [code]: !old[code] })); }} />
            <Flag code={code} /> {label}
          </div>
        ))}
      </div>
    </div>
  );
  const toggles = (values: Record<string, boolean>, set: (next: Record<string, boolean>) => void) =>
    Object.entries(values).map(([key, on]) => (
      <div key={key} className={cn(block, "flex items-center justify-between px-4 py-3 text-[14px] font-medium text-ink")}>{key}<Switch checked={on} onChange={(next) => { dirty(); set({ ...values, [key]: next }); }} /></div>
    ));
  const inputs = (rows: string[][]) =>
    rows.map(([label, value]) => <Label key={label} text={label}><input defaultValue={value} onChange={dirty} className={cn(field, "h-[36px]")} /></Label>);

  const general = (
    <div className="grid items-start gap-[18px] lg:grid-cols-[402px_minmax(0,1fr)]">
      <div className="space-y-[11px]">
        <div className={cn(block, "px-[14px] pb-[16px] pt-[10px]")}>
          <Label text="Sayt nomi" must><input value={name} onChange={(event) => { dirty(); setName(event.target.value); }} className={cn(field, "h-[31px] text-[13px]")} /></Label>
          <div className="mt-[12px] flex flex-wrap items-center gap-[8px] text-[12.5px] tracking-[-0.035em] text-body"><Link2 className="size-[15px] text-ink" /> Sizning saytingiz: <Link href="/s/moda-uz" className="inline-flex items-center gap-[8px] text-primary">https://modauz.saytstudio.uz <ExternalLink className="size-[15px]" /></Link></div>
        </div>
        {languages}
        <div className={cn(block, "px-[10px] pb-[6px] pt-[7px]")}>
          <SubHead icon={Clock} title="Ish vaqti" text="Do'koningizning ish vaqtini belgilang." blue />
          <div className="mt-[4px]">
            {days.map((day, index) => {
              const row = hours[index];
              return (
                <div key={day} className={cn("flex h-[27.6px] items-center gap-[11px] text-[12.5px] tracking-[-0.03em] text-ink", index > 0 && "border-t border-line/50")}>
                  <Tick size={14} label={day} on={row.on} onChange={() => patchDay(index, { on: !row.on })} />
                  <span className="w-[93px] pl-[6px]">{day}</span>
                  {(["from", "to"] as const).map((key) => (
                    <span key={key} className="contents">
                      {key === "to" ? <span>–</span> : null}
                      <span className={cn("flex h-[25px] min-w-0 flex-1 items-center rounded-[6px] border border-line px-[11px]", row.on ? "bg-white" : "bg-[#eef1f8] text-muted")}>
                        <input aria-label={`${day} ${key === "from" ? "ochilish" : "yopilish"}`} disabled={!row.on} value={row.on ? row[key] : "Yopiq"} onChange={(event) => patchDay(index, { [key]: event.target.value })} className="w-full min-w-0 bg-transparent outline-none" />
                        <Clock className="size-[12px] shrink-0 text-muted" />
                      </span>
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-[11px]">
        <div className={cn(block, "px-[14px] pb-[10px] pt-[6px]")}>
          <div className="flex items-center gap-[8px] text-[12.5px] font-medium tracking-[-0.035em] text-ink">Favicon (brauzer ikonkasi) <Info className="size-[15px]" /></div>
          <div className="mt-[9px] flex items-center gap-[12px]">
            <span className="relative grid size-[87px] shrink-0 place-items-center rounded-[10px] bg-[#f4f7fd]">
              {icon === null ? <ImageIcon className="size-7 text-muted" /> : icon ? <img src={icon} alt="" className="size-[72px] rounded-[10px] object-cover" /> : <span className="grid size-[72px] place-items-center rounded-[12px] bg-[#0b2149] text-white"><BagIcon className="size-[38px]" strokeWidth={1.3} /></span>}
              {icon !== null ? <button type="button" aria-label="Faviconni olib tashlash" onClick={() => { dirty(); setIcon(null); }} className="absolute -right-[2px] -top-[4px] grid size-[18px] place-items-center rounded-full border border-primary bg-white text-primary"><X className="size-3" strokeWidth={2.5} /></button> : null}
            </span>
            <label className="flex h-[74px] flex-1 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[9px] border border-dashed border-[#8fb0ea] bg-[#f7faff] tracking-[-0.035em]">
              <span className="flex items-center gap-[11px] text-[13.5px] font-medium text-ink"><Upload className="size-[18px] text-primary" /> Favicon yuklash</span>
              <span className="text-[11.5px] text-body">PNG, ICO • 32 × 32 px (maks. 1 MB)</span>
              <input type="file" accept="image/png,image/x-icon" hidden onChange={(event) => loadIcon(event.target.files?.[0])} />
            </label>
          </div>
        </div>
        <div className={cn(block, "px-[11px] pb-[9px] pt-[12px]")}>
          <SubHead icon={MapPin} title="Manzil" text="Do'koningizning aniq manzilini kiriting." blue />
          <label className="mt-[10px] flex h-[31px] items-center gap-[12px] rounded-[8px] border border-[#cfd9ea] px-[10px]">
            <MapPin className="size-[15px] shrink-0 text-body" />
            <input aria-label="Manzil" value={address} onChange={(event) => { dirty(); setAddress(event.target.value); }} className="w-full bg-transparent text-[12.5px] tracking-[-0.035em] text-ink outline-none" />
          </label>
          <div className="relative mt-[14px] h-[216px] overflow-hidden rounded-[8px] bg-[#eef1f5]">
            <img src="/design/set/map.jpg" alt="Xarita namunasi" className="size-full object-cover transition-transform" style={{ transform: `scale(${zoom})` }} />
            <div className="absolute left-1/2 top-[39px] -translate-x-1/2 whitespace-nowrap rounded-[8px] bg-white px-[11px] py-[7px] text-[11.5px] leading-[1.35] tracking-[-0.03em] shadow-[0_4px_14px_rgba(20,50,120,.16)]"><b className="block text-ink">{name}</b><span className="text-body">{address.split(", ").slice(-2).join(", ")}</span></div>
            <svg viewBox="0 0 24 32" className="absolute left-1/2 top-[93px] h-[31px] w-[25px] -translate-x-1/2"><path fill="#0060ff" d="M12 0C5 0 0 5 0 11.500 0 19.500 12 32 12 32s12-12.500 12-20.500C24 5 19 0 12 0z" /><circle cx="12" cy="11.5" r="4.5" fill="#fff" /></svg>
            <div className="absolute bottom-[13px] right-[9px] w-[28px] rounded-[7px] bg-white text-ink shadow-[0_3px_10px_rgba(20,50,120,.16)]">
              <button type="button" aria-label="Yaqinlashtirish" onClick={() => setZoom((value) => Math.min(2.5, value + 0.25))} className="grid h-[28px] w-full place-items-center border-b border-line"><Plus className="size-4" /></button>
              <button type="button" aria-label="Uzoqlashtirish" onClick={() => setZoom((value) => Math.max(1, value - 0.25))} className="grid h-[28px] w-full place-items-center"><Minus className="size-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const seo = (
    <>
      <Label text="Sarlavha (Title)" must><input defaultValue="ModaUZ | Zamonaviy kiyimlar do'koni" onChange={dirty} className={cn(field, "h-[36px]")} /></Label>
      <Label text="Tavsif (Meta Description)" must><textarea defaultValue="Ayollar va erkaklar uchun sifatli, zamonaviy va qulay kiyimlar bir joyda." onChange={dirty} className={cn(field, "block h-[84px] py-2")} /></Label>
    </>
  );

  return (
    <ClassicFrame onSave={save}>
      <div className="flex h-full flex-col gap-[10px] overflow-auto p-3 lg:overflow-hidden lg:p-[13px_12px_11px_11px]">
        <div className="flex shrink-0 items-center gap-[15px] pl-[4px]">
          <span className="grid size-[42px] shrink-0 place-items-center rounded-[11px] bg-white text-primary shadow-[0_3px_12px_rgba(20,50,120,.07)]"><Settings className="size-[27px]" strokeWidth={1.7} /></span>
          <div className="tracking-[-0.045em]">
            <h1 className="text-[20px] font-bold leading-tight text-ink">Sayt sozlamalari</h1>
            <p className="text-[14px] leading-tight text-body">Saytingizning asosiy ma&apos;lumotlari va ishlash sozlamalarini boshqaring.</p>
          </div>
        </div>
        <div className="flex flex-col gap-[10px] lg:min-h-0 lg:flex-1 lg:flex-row">
          <Panel className="grid shrink-0 grid-cols-2 gap-[3px] p-[8px] lg:block lg:w-[199px]">
            {tabs.map(([label, Icon]) => (
              <button key={label} type="button" onClick={() => setTab(label)} className={cn("flex h-[38px] w-full items-center gap-[13px] whitespace-nowrap rounded-[8px] pl-[11px] pr-[4px] text-left text-[13px] font-medium tracking-[-0.045em] lg:mb-[3px]", tab === label ? "bg-[#dfeaff] text-primary" : "text-ink hover:bg-slate-50")}><Icon className="size-[19px] shrink-0" strokeWidth={1.6} /> <span className="truncate">{label}</span></button>
            ))}
          </Panel>
          <Panel className="panel-scroll min-w-0 flex-1 overflow-auto p-[11px]">
            <div className="mb-[9px] flex items-center gap-[15px] pl-[9px]">
              <CurrentIcon className="size-[25px] text-primary" strokeWidth={1.6} />
              <div className="tracking-[-0.04em]">
                <div className="text-[16.5px] font-bold leading-tight text-ink">{tab === "Umumiy" ? "Umumiy sozlamalar" : tab}</div>
                <div className="text-[12.5px] leading-tight text-body">{current[2]}</div>
              </div>
            </div>
            {tab === "Umumiy" ? general : tab === "Domen" ? domain : (
              <div className="max-w-[560px] space-y-[14px] pl-[9px] pt-[6px]">
                {tab === "Aloqa" ? inputs(contacts) : null}
                {tab === "Yetkazib berish" ? inputs(delivery) : null}
                {tab === "To'lov" ? toggles(pay, setPay) : null}
                {tab === "Telegram bildirishnoma" ? toggles(tg, setTg) : null}
                {tab === "Tillar" ? languages : null}
                {tab === "SEO" ? seo : null}
              </div>
            )}
          </Panel>
        </div>
        <Panel className="flex h-[54px] shrink-0 items-center justify-between gap-3 pl-[18px] pr-[10px]">
          <span className="flex items-center gap-[11px] text-[13px] tracking-[-0.035em] text-body"><CheckCircle2 className={cn("size-[21px]", saved && "text-success")} strokeWidth={1.6} /> {saved ? "Barcha o'zgarishlar saqlangan" : "O'zgarishlar saqlanmagan"}</span>
          <button type="button" onClick={save} className="flex h-[35px] items-center gap-[13px] whitespace-nowrap rounded-[9px] bg-primary px-[25px] text-[13.5px] font-medium tracking-[-0.03em] text-white"><Check className="size-[19px]" /> O&apos;zgarishlarni saqlash</button>
        </Panel>
      </div>
    </ClassicFrame>
  );
}
