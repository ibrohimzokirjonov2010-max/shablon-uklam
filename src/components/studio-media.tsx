"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  CloudUpload,
  Image as ImageIcon,
  Infinity as InfinityIcon,
  Info,
  Layers,
  LayoutGrid,
  List,
  Scissors,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { ClassicFrame, field, ModaCanvas, useOpening } from "./studio-canvas";
import { Label } from "./studio-pages";
import { shrinkImage } from "@/lib/image";
import type { Product, Section } from "@/lib/data/types";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

type Media = { name: string; src: string; size: string; dim: string; alt: string };

const media = (file: string, name: string, size: string, wide: boolean, alt: string): Media => ({ name, src: `/design/media/${file}.jpg`, size, dim: wide ? "1920 × 1080" : "1080 × 1080", alt });
const mine: Media[] = [
  media("hero-moda", "hero-moda.jpg", "1.8 MB", true, "ModaUZ – zamonaviy kiyimlar kolleksiyasi"),
  media("katalog-banner", "katalog-banner.jpg", "2.4 MB", true, "ModaUZ katalogi"),
  media("oyoq-kiyim", "oyoq-kiyim.jpg", "1.2 MB", false, "Oq krossovka"),
  media("sumka", "sumka.jpg", "1.6 MB", false, "Bordo charm sumka"),
  media("sviter", "sviter.jpg", "1.4 MB", false, "Trikotaj sviterlar"),
  media("mato-faktura", "mato-faktura.jpg", "3.1 MB", true, "Bordo mato"),
  media("model-ayol", "model-ayol.jpg", "2.0 MB", false, "Ko'zoynakli ayol model"),
  media("model-erkak", "model-erkak.jpg", "1.9 MB", false, "Ko'zoynakli erkak model"),
  media("dokon", "do'kon.jpg", "2.8 MB", true, "ModaUZ do'koni"),
  media("qadoqlash", "qadoqlash.jpg", "1.3 MB", false, "ModaUZ qadoqlari"),
];
const more: Media[] = ["hoodie", "kurtka", "polo", "sneakers", "bag", "folded", "cotton", "fabric", "blazer", "jilet", "koylak", "office", "rack", "hoodiezip", "sviter", "woman", "man", "perfume"].map((name, index) => ({ name: `${name}.jpg`, src: `/design/p/${name}.jpg`, size: `${(1.1 + (index % 7) * 0.2).toFixed(1)} MB`, dim: "1080 × 1080", alt: name }));
const free: Media[] = ["store", "interior", "rail", "stack", "jackets", "mannequin", "paperbag"].map((name) => ({ name: `${name}.jpg`, src: `/design/gal/${name}.jpg`, size: "1.4 MB", dim: "1600 × 1067", alt: name }));

/** Pictures already used on the owner's site. */
function siteMedia(sections: Section[], products: Product[]): Media[] {
  const used: [string, string][] = [];
  sections.forEach((section) => { if (typeof section.data.image === "string" && section.data.image) used.push([section.data.image, section.label]); });
  products.forEach((product) => { if (product.image) used.push([product.image, product.name]); });
  return used.filter(([src], index) => used.findIndex((item) => item[0] === src) === index).map(([src, name]) => ({ name, src, size: "", dim: "Saytda ishlatilgan", alt: name }));
}

/* ------------------------------------------------------------------ 19 */

export function MediaScreen() {
  const { toast, own: real, sections, products } = useApp();
  const router = useRouter();
  const open = useOpening();
  const [tab, setTab] = useState<"mine" | "free">("mine");
  const [own, setOwn] = useState<Media[]>(() => (real ? siteMedia(sections, products) : [...mine, ...more]));
  const [query, setQuery] = useState("");
  const [grid, setGrid] = useState(true);
  const [sort, setSort] = useState("new");
  const [picked, setPicked] = useState(() => (real ? own[0]?.src ?? "" : mine[0].src));
  const list = (tab === "mine" ? own : free).filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()));
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "size") list.sort((a, b) => parseFloat(b.size) - parseFloat(a.size));
  const current = [...own, ...free].find((item) => item.src === picked);

  const load = async (files: FileList | null) => {
    const good = [...(files ?? [])].filter((file) => file.type.startsWith("image/") && file.size <= 10 * 1024 * 1024);
    if (!good.length) return;
    const next = (await Promise.all(good.map(async (file): Promise<Media> => ({ name: file.name, src: await shrinkImage(file, 1200).catch(() => ""), size: `${(file.size / 1048576).toFixed(1)} MB`, dim: "Yangi", alt: "" })))).filter((item) => item.src);
    if (!next.length) { toast("error", "Rasm ochilmadi"); return; }
    setOwn((old) => [...next, ...old]);
    setPicked(next[0].src);
    toast("success", `${next.length} ta rasm yuklandi`);
  };
  const remove = () => {
    const rest = own.filter((item) => item.src !== picked);
    setOwn(rest);
    setPicked(rest[0]?.src ?? "");
    toast("success", "Rasm o'chirildi");
  };
  const choose = () => {
    if (!current) return;
    open.set({ openImage: current.src, openImageName: current.name });
    toast("success", "Rasm almashtirildi");
    router.push("/studio/kontent");
  };

  const modal = (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#26365c]/55 p-3 lg:items-start lg:pt-[70px]" role="dialog" aria-modal="true" aria-label="Media kutubxona">
      <div className="panel-scroll relative flex max-h-full w-full max-w-[1109px] flex-col overflow-auto rounded-[18px] bg-[#fdfdff] px-4 pb-4 pt-[14px] shadow-[0_30px_80px_rgba(10,25,70,.35)] lg:h-[724px] lg:pl-[21px] lg:pr-[13px]">
        <div className="flex items-center gap-[17px] pl-[3px]">
          <span className="grid size-[40px] place-items-center rounded-[10px] text-primary shadow-[0_3px_12px_rgba(20,50,120,.08)]"><ImageIcon className="size-[28px]" strokeWidth={1.6} /></span>
          <div className="flex-1 tracking-[-0.045em]">
            <div className="text-[22px] font-bold leading-tight text-ink">Media kutubxona</div>
            <div className="text-[14px] text-body">Saytingizda ishlatadigan rasmlarni boshqaring.</div>
          </div>
          <Link href="/studio/kontent" aria-label="Yopish" className="mr-[16px] text-ink"><X className="size-[21px]" strokeWidth={1.7} /></Link>
        </div>

        <div className="mt-[23px] flex flex-wrap items-center gap-3">
          <div className="flex rounded-[10px] border border-line/70">
            {([["mine", "Mening rasmlarim", ImageIcon], ["free", "Bepul rasmlar", Sparkles]] as const).map(([id, label, Icon]) => (
              <button key={id} type="button" onClick={() => setTab(id)} className={cn("flex h-[42px] items-center gap-[12px] whitespace-nowrap rounded-[9px] px-4 text-[14px] font-medium tracking-[-0.03em] lg:px-[32px]", tab === id ? "border-b-2 border-primary bg-[#dfeaff] text-primary" : "text-ink")}><Icon className="size-[20px]" strokeWidth={1.6} /> {label}</button>
            ))}
          </div>
          <label className="flex h-[36px] w-full items-center gap-[13px] rounded-[9px] border border-[#cfd9ea] px-[14px] sm:w-[398px] lg:ml-auto lg:mr-[51px]">
            <Search className="size-[17px] text-body" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rasm nomi bo'yicha qidirish..." className="w-full bg-transparent text-[13.5px] tracking-[-0.03em] outline-none placeholder:text-muted" />
          </label>
          <div className="flex rounded-[10px] shadow-[0_2px_10px_rgba(20,50,120,.07)] lg:mr-[12px]">
            <button type="button" aria-label="Katak" onClick={() => setGrid(true)} className={cn("grid h-[41px] w-[51px] place-items-center rounded-[9px]", grid ? "bg-[#d7e6ff] text-primary" : "text-ink")}><LayoutGrid className="size-[21px]" strokeWidth={1.7} /></button>
            <button type="button" aria-label="Ro'yxat" onClick={() => setGrid(false)} className={cn("grid h-[41px] w-[51px] place-items-center rounded-[9px]", !grid ? "bg-[#d7e6ff] text-primary" : "text-ink")}><List className="size-[21px]" strokeWidth={1.7} /></button>
          </div>
        </div>

        <div className="mt-[18px] grid min-h-0 flex-1 gap-[16px] lg:grid-cols-[minmax(0,1fr)_329px]">
          <div className="flex min-h-0 flex-col">
            <label onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); load(event.dataTransfer.files); }} className="relative flex h-[161px] shrink-0 cursor-pointer items-center justify-center rounded-[13px] border border-dashed border-[#8fb0ea] bg-[#f5f8ff] lg:mt-[5px] lg:pr-[184px]">
              <span className="flex flex-col items-center tracking-[-0.04em]">
                <CloudUpload className="size-[46px] text-primary" strokeWidth={1.3} />
                <span className="text-[17px] font-semibold leading-tight text-ink">Rasmlarni shu yerga tashlang</span>
                <span className="text-[13px] leading-tight text-body">yoki</span>
                <span className="mt-[5px] flex h-[36px] items-center gap-[10px] rounded-[8px] border border-line bg-white px-[27px] text-[13.5px] font-medium text-ink"><ImageIcon className="size-[20px] text-primary" /> Rasmlarni tanlang</span>
              </span>
              <span className="absolute right-[23px] top-1/2 hidden w-[176px] -translate-y-1/2 space-y-[13px] whitespace-nowrap rounded-[10px] bg-white px-[20px] py-[15px] text-[13px] tracking-[-0.035em] text-body shadow-[0_3px_14px_rgba(20,50,120,.06)] md:block">
                <span className="flex items-center gap-[12px]"><ImageIcon className="size-[18px]" /> JPG, PNG, WEBP</span>
                <span className="flex items-center gap-[12px]"><Layers className="size-[18px]" /> Har biri: max 10 MB</span>
                <span className="flex items-center gap-[12px]"><InfinityIcon className="size-[18px]" /> Cheklovsiz yuklash</span>
              </span>
              <input type="file" accept="image/*" multiple hidden onChange={(event) => load(event.target.files)} />
            </label>
            <div className="mb-[13px] mt-[20px] flex items-center justify-between pl-[2px] tracking-[-0.04em] text-ink">
              <span className="text-[16.5px] font-semibold">{tab === "mine" ? "Mening rasmlarim" : "Bepul rasmlar"} ({list.length})</span>
              <label className="flex items-center gap-[12px] text-[13px]">Saralash:
                <span className="relative">
                  <select value={sort} onChange={(event) => setSort(event.target.value)} className={cn(field, "h-[32px] w-[132px] appearance-none text-[13px]")}>
                    <option value="new">Eng yangi</option><option value="name">Nomi bo&apos;yicha</option><option value="size">Hajmi bo&apos;yicha</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-[10px] top-1/2 size-4 -translate-y-1/2" />
                </span>
              </label>
            </div>
            <div className={cn("panel-scroll grid min-h-0 flex-1 content-start gap-x-[11px] overflow-auto p-[2px] pb-2", grid ? "grid-cols-2 gap-y-[18px] sm:grid-cols-3 lg:grid-cols-5" : "grid-cols-1 gap-y-[8px]")}>
              {list.map((item) => {
                const on = picked === item.src;
                return (
                  <button key={item.src} type="button" onClick={() => setPicked(item.src)} className={cn("text-left tracking-[-0.035em]", !grid && "flex items-center gap-4")}>
                    <span className={cn("relative block overflow-hidden rounded-[10px]", grid ? "h-[108px]" : "h-[54px] w-[84px] shrink-0", on && "border-2 border-primary p-[2px]")}>
                      <img src={item.src} alt="" className={cn("size-full object-cover object-top", on && "rounded-[7px]")} />
                      <span className={cn("absolute right-[7px] top-[6px] grid size-[19px] place-items-center rounded-[5px] border", on ? "border-primary bg-primary text-white" : "border-[#b5c0d6] bg-white")}>{on ? <Check className="size-3.5" strokeWidth={3} /> : null}</span>
                    </span>
                    <span className={cn("block", grid && "mt-[6px] pl-[8px]")}>
                      <span className="block truncate text-[12.5px] font-medium text-ink">{item.name}</span>
                      <span className="block whitespace-nowrap text-[11px] text-body">{item.size ? `${item.size} • ` : ""}{item.dim}</span>
                    </span>
                  </button>
                );
              })}
              {!list.length ? <div className="col-span-full py-8 text-center text-[13.5px] text-muted">Rasm topilmadi.</div> : null}
            </div>
          </div>

          <div className="rounded-[12px] border border-line/60 shadow-[0_3px_14px_rgba(20,50,120,.05)]">
            <div className="flex h-[47px] items-center gap-[11px] border-b border-line/60 px-[18px] text-[16.5px] font-semibold tracking-[-0.045em] text-ink"><Info className="size-[22px] text-primary" strokeWidth={1.7} /> Rasm ma&apos;lumotlari</div>
            {current ? (
              <div className="p-[15px]">
                <img src={current.src} alt={current.alt} className="h-[173px] w-full rounded-[10px] object-cover object-top" />
                <div className="mt-[14px] flex items-center gap-[10px] tracking-[-0.035em]">
                  <span className="grid size-[32px] place-items-center rounded-[8px] bg-[#eaf2ff] text-primary"><ImageIcon className="size-[21px]" strokeWidth={1.7} /></span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13.5px] font-semibold text-ink">{current.name}</span>
                    <span className="block text-[12.5px] text-body">{current.size} • {current.dim} • JPG</span>
                  </span>
                </div>
                <Label className="mt-[21px]" text="Alt matn (SEO uchun)"><input key={current.src} defaultValue={current.alt} className={cn(field, "h-[43px] px-[14px]")} /></Label>
                <div className="mt-[18px] grid grid-cols-2 gap-[13px]">
                  <button type="button" onClick={() => toast("info", "Rasm kesish oynasi hali ulanmagan")} className="flex h-[45px] items-center justify-center gap-[12px] rounded-[9px] border border-line text-[14px] font-medium text-ink"><Scissors className="size-[19px]" strokeWidth={1.7} /> Kesish</button>
                  <button type="button" disabled={tab === "free"} onClick={remove} className="flex h-[45px] items-center justify-center gap-[12px] rounded-[9px] border border-[#f2a3ac] bg-[#fdeaec] text-[14px] font-medium text-[#d3122b] disabled:opacity-50"><Trash2 className="size-[19px]" strokeWidth={1.7} /> O&apos;chirish</button>
                </div>
                <button type="button" onClick={choose} className="mt-[17px] flex h-[46px] w-full items-center justify-center gap-[13px] rounded-[9px] bg-primary text-[15px] font-medium text-white"><Check className="size-[21px]" /> Tanlash</button>
              </div>
            ) : <div className="p-8 text-center text-[13.5px] text-muted">Rasm tanlang.</div>}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ClassicFrame dim={modal}>
      <div className="h-full overflow-hidden p-3 pt-[22px] lg:pr-[460px]"><ModaCanvas tone="navy" size="md" /></div>
    </ClassicFrame>
  );
}
