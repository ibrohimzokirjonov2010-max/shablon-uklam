"use client";

import { useState } from "react";
import {
  Check,
  FileText,
  Home,
  Info,
  LayoutGrid,
  List,
  MoreHorizontal,
  Phone,
  Plus,
  ShoppingCart,
  Tag,
  X,
  type LucideIcon,
} from "lucide-react";
import { GoogleIcon } from "./icons";
import { ClassicFrame, field, ModaCanvas } from "./studio-canvas";
import { Switch } from "./ui";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

export function Tick({ on, onChange, label, size = 17 }: { on: boolean; onChange: () => void; label: string; size?: number }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} aria-label={label} onClick={onChange} className={cn("grid shrink-0 place-items-center rounded-[4.5px] border-[1.4px]", on ? "border-primary bg-primary text-white" : "border-[#a9b5cf] bg-white")} style={{ width: size, height: size }}>
      {on ? <Check className="size-3" strokeWidth={3.4} /> : null}
    </button>
  );
}

export function Label({ text, must, count, over, className, children }: { text: React.ReactNode; must?: boolean; count?: string; over?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-[5px] flex justify-between text-[12.5px] font-medium tracking-[-0.035em] text-ink">
        <span>{text}{must ? <span className="text-[#e11d2e]"> *</span> : null}</span>
        {count ? <span className={cn("font-normal", over ? "text-danger" : "text-body")}>{count}</span> : null}
      </span>
      {children}
    </label>
  );
}

type SitePage = { name: string; path: string; icon: LucideIcon; menu: boolean; title: string; text: string };

const startPages: SitePage[] = [
  { name: "Bosh sahifa", path: "", icon: Home, menu: true, title: "ModaUZ | Zamonaviy kiyimlar do'koni", text: "Ayollar va erkaklar uchun sifatli, zamonaviy va qulay kiyimlar bir joyda." },
  { name: "Katalog", path: "katalog", icon: LayoutGrid, menu: true, title: "Katalog – ModaUZ | Kiyimlar va aksessuarlar", text: "ModaUZ katalogi: ayollar va erkaklar uchun zamonaviy kiyimlar, poyabzallar va aksessuarlar. Keng tanlov, qulay narxlar va tez yetkazib berish." },
  { name: "Mahsulot sahifasi", path: "mahsulot", icon: Tag, menu: false, title: "Mahsulot – ModaUZ", text: "Mahsulot haqida to'liq ma'lumot, o'lchamlar va narx." },
  { name: "Biz haqimizda", path: "biz-haqimizda", icon: Info, menu: true, title: "Biz haqimizda – ModaUZ", text: "ModaUZ do'koni haqida: kolleksiyalar, xizmat va manzil." },
  { name: "Aloqa", path: "aloqa", icon: Phone, menu: true, title: "Aloqa – ModaUZ", text: "Telefon, Telegram, manzil va ish vaqti." },
  { name: "Savat", path: "savat", icon: ShoppingCart, menu: false, title: "Savat – ModaUZ", text: "Tanlangan mahsulotlar va buyurtma berish." },
];

export function PagesScreen() {
  const { toast } = useApp();
  const [pages, setPages] = useState(startPages);
  const [active, setActive] = useState(1);
  const [menuFor, setMenuFor] = useState<number | null>(null);
  const [open, setOpen] = useState(true);
  const page = pages[active] ?? pages[0];
  const PageIcon = page.icon;
  const patch = (next: Partial<SitePage>) => setPages((list) => list.map((item, index) => (index === active ? { ...item, ...next } : item)));
  const show = (index: number) => {
    setActive(index);
    setOpen(true);
  };
  const copy = (index: number) => {
    setPages((list) => [...list, { ...list[index], name: `${list[index].name} (nusxa)`, path: `${list[index].path || "bosh"}-2` }]);
    setMenuFor(null);
  };
  const remove = (index: number) => {
    setPages((list) => list.filter((_, at) => at !== index));
    setActive(0);
    setMenuFor(null);
    toast("success", "Sahifa o'chirildi");
  };
  const add = () => {
    setPages((list) => [...list, { name: "Yangi sahifa", path: `sahifa-${list.length + 1}`, icon: FileText, menu: true, title: "Yangi sahifa – ModaUZ", text: "" }]);
    show(pages.length);
  };

  return (
    <ClassicFrame active="/studio/kontent" onSave={() => toast("success", "Sahifa sozlamalari saqlandi")}>
      <div className="relative flex h-full flex-col gap-3 overflow-auto p-3 lg:flex-row lg:overflow-hidden lg:p-0">
        <div className="shrink-0 lg:w-[189px] lg:pl-[13px] lg:pt-[30px]">
          <div className="flex items-center gap-[10px] text-[18px] font-bold tracking-[-0.045em] text-ink"><FileText className="size-[25px] text-primary" strokeWidth={1.7} /> Sahifalar</div>
          <p className="mt-[2px] text-[12.5px] leading-[1.45] tracking-[-0.03em] text-body">Saytingizdagi barcha sahifalarni boshqaring.</p>
          <div className="mt-[18px] space-y-[8px]">
            {pages.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className={cn("relative flex h-[39px] items-center rounded-[9px] border", active === index ? "border-[#cfe0ff] bg-[#d9e7ff] text-primary" : "border-line/60 bg-white text-ink")}>
                  <button type="button" onClick={() => show(index)} className="flex h-full min-w-0 flex-1 items-center gap-[11px] pl-[9px] text-left text-[12.5px] font-medium tracking-[-0.035em]">
                    <Icon className="size-[18px] shrink-0" strokeWidth={1.7} /> <span className="truncate">{item.name}</span>
                  </button>
                  <button type="button" aria-label={`${item.name} amallari`} onClick={() => setMenuFor(menuFor === index ? null : index)} className="grid h-full w-[36px] place-items-center text-ink"><MoreHorizontal className="size-4" strokeWidth={2.6} /></button>
                  {menuFor === index ? (
                    <div className="absolute right-0 top-[41px] z-30 w-[150px] rounded-[9px] border border-line bg-white p-1 text-[12.5px] text-ink shadow-lg">
                      <button type="button" onClick={() => copy(index)} className="block w-full rounded-md px-3 py-2 text-left hover:bg-slate-50">Nusxalash</button>
                      <button type="button" disabled={index === 0} onClick={() => remove(index)} className="block w-full rounded-md px-3 py-2 text-left text-danger hover:bg-red-50 disabled:opacity-40">O&apos;chirish</button>
                    </div>
                  ) : null}
                </div>
              );
            })}
            <button type="button" onClick={add} className="!mt-[19px] flex h-[38px] w-full items-center justify-center gap-[10px] rounded-[9px] bg-primary text-[14px] font-medium tracking-[-0.03em] text-white"><Plus className="size-[18px]" /> Sahifa qo&apos;shish</button>
          </div>
        </div>

        <main className={cn("panel-scroll hidden min-w-0 flex-1 overflow-auto pt-[24px] lg:block", open ? "lg:pr-[384px]" : "pr-3")}>
          <ModaCanvas tone="navy" size="sm" />
        </main>

        {open ? (
          <aside className="panel-scroll shrink-0 overflow-auto rounded-[14px] bg-white px-[17px] pb-[24px] pt-[21px] shadow-[0_8px_34px_rgba(20,50,120,.14)] lg:absolute lg:right-[4px] lg:top-[14px] lg:max-h-[calc(100%-20px)] lg:w-[379px]">
            <div className="flex items-center gap-[13px] pl-[3px] text-[17px] tracking-[-0.045em] text-ink">
              <PageIcon className="size-[23px] text-primary" strokeWidth={1.8} />
              <span className="min-w-0 flex-1 truncate"><b>{page.name}</b> — sahifa sozlamalari</span>
              <button type="button" aria-label="Yopish" onClick={() => setOpen(false)}><X className="size-[19px]" /></button>
            </div>
            <Label className="mt-[19px]" text="Nomi" must><input value={page.name} onChange={(event) => patch({ name: event.target.value })} className={cn(field, "h-[35px]")} /></Label>
            <Label className="mt-[13px]" text="Havola (URL)" must>
              <span className="flex h-[36px] overflow-hidden rounded-[8px] border border-[#cfd9ea] focus-within:border-primary">
                <span className="grid w-[33px] place-items-center bg-[#eaf0fa] text-[13px] text-ink">/</span>
                <input value={page.path} onChange={(event) => patch({ path: event.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") })} className="min-w-0 flex-1 px-3 text-[13.5px] tracking-[-0.025em] text-ink outline-none" />
              </span>
            </Label>
            <div className="mt-[17px] flex items-center gap-[16px] pl-[7px]">
              <List className="size-[18px] text-ink" />
              <div className="flex-1 tracking-[-0.035em]">
                <div className="text-[13.5px] font-semibold text-ink">Menyuda ko&apos;rsatish</div>
                <div className="text-[12px] text-body">Bu sahifa sayt menyusida ko&apos;rinadi.</div>
              </div>
              <Switch checked={page.menu} onChange={(menu) => patch({ menu })} />
            </div>
            <div className="my-[17px] h-px bg-line/70" />
            <div className="flex items-center gap-[12px]">
              <GoogleIcon className="size-[27px]" />
              <div className="tracking-[-0.035em]">
                <div className="text-[14.5px] font-bold text-ink">SEO (Google uchun)</div>
                <div className="text-[12px] text-body">Qidiruv tizimlarida yaxshi topilishi uchun ma&apos;lumot kiriting.</div>
              </div>
            </div>
            <Label className="mt-[14px]" text="Sarlavha (Title)" must count={`${page.title.length} / 60`} over={page.title.length > 60}>
              <input value={page.title} onChange={(event) => patch({ title: event.target.value })} className={cn(field, "h-[35px] text-[13px]")} />
            </Label>
            <Label className="mt-[14px]" text="Tavsif (Meta Description)" must count={`${page.text.length} / 160`} over={page.text.length > 160}>
              <textarea value={page.text} onChange={(event) => patch({ text: event.target.value })} className={cn(field, "block h-[71px] px-[9px] py-[7px] text-[12.5px] leading-[1.4]")} />
            </Label>
            <div className="my-[15px] h-px bg-line/70" />
            <div className="text-[12.5px] font-medium tracking-[-0.035em] text-ink">Google&apos;da ko&apos;rinish (oldindan)</div>
            <div className="mt-[7px] rounded-[9px] border border-line p-[12px] tracking-[-0.035em]">
              <div className="flex items-center gap-[11px]">
                <GoogleIcon className="size-[21px]" />
                <div className="text-[12px] leading-[1.25]">
                  <div className="font-medium text-ink">ModaUZ</div>
                  <div className="text-muted">https://modauz.saytstudio.uz/{page.path}</div>
                </div>
              </div>
              <div className="mt-[7px] truncate text-[14.5px] font-medium text-[#1a3fd0]">{page.title || "Sarlavha yozilmagan"}</div>
              <div className="mt-[3px] line-clamp-2 text-[12px] leading-[1.4] text-body">{page.text || "Tavsif yozilmagan"}</div>
            </div>
          </aside>
        ) : null}
      </div>
    </ClassicFrame>
  );
}
