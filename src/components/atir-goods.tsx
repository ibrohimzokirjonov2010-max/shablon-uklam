"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft, Bold, Box, Check, ChevronDown, Clock, Eye, FileText, Gem, ImagePlus, Info, Italic, LayoutGrid, Link2, List, ListOrdered, Minus, Pencil, Plus, Search, Settings2, ShoppingCart, Sparkles, Tag, Trash2, Underline, Warehouse, X, CircleSlash,
} from "lucide-react";
import { shrinkImage } from "@/lib/image";
import { useSite } from "@/lib/own";
import { SCENTS } from "@/lib/design-bind";
import { cn } from "@/lib/cn";
import { BADGES, BRANDS, CATEGORIES, CONCENTRATIONS, offOf, short, VOLUMES } from "@/lib/atir";
import type { Product } from "@/lib/data/types";
import { useTouch } from "./food-kit";
import {
  Bottle, Card, field, IconTile, Label, mainBtn, PageHead, Pager, Perfume, PerfumeIcon, PhoneTop, Pill, SampleOffer, softBtn, somText, spaced, Stat, stickyPhone, Switch, Title, TopRight, useAtirData, digits, type AtirApp, type Glyph,
} from "./atir-kit";

type State = "" | "faol" | "nofaol" | "qoralama" | "tugagan" | "kam";
const stateOf = (product: Product): Exclude<State, "" | "kam"> => (product.draft ? "qoralama" : product.stock <= 0 ? "tugagan" : product.active ? "faol" : "nofaol");
const metaOf = (product: Product) => [short(product.concentration), product.volume || product.sizes[0]].filter(Boolean).join(" • ");

export function AtirGoods() {
  const params = useSearchParams();
  const app = useAtirData();
  if (params.has("yangi") || params.get("tahrir")) return <GoodForm app={app} id={params.get("tahrir") ?? ""} />;
  if (params.get("mahsulot")) return <GoodView app={app} id={params.get("mahsulot")!} />;
  return <Goods app={app} />;
}

function Goods({ app }: { app: AtirApp }) {
  const router = useRouter();
  const touch = useTouch();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [state, setState] = useState<State>("");
  const [grid, setGrid] = useState(false);
  const [marked, setMarked] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const goods = app.products;
  const categories = [...new Set([...CATEGORIES, ...goods.map((one) => one.category).filter(Boolean)])];
  const count = (one: State) => goods.filter((product) => stateOf(product) === one).length;
  const low = goods.filter((product) => !product.draft && product.stock > 0 && product.stock <= (product.minStock ?? 3)).length;
  const rows = useMemo(() => goods.filter((product) => (!category || product.category === category) && (!state || (state === "kam" ? !product.draft && product.stock > 0 && product.stock <= (product.minStock ?? 3) : stateOf(product) === state)) && `${product.name} ${product.brand ?? ""} ${product.sku}`.toLowerCase().includes(query.trim().toLowerCase())), [goods, category, state, query]);
  const size = grid ? 12 : 6;
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const shown = rows.slice((Math.min(page, pages) - 1) * size, Math.min(page, pages) * size);
  const remove = (product: Product) => { if (!window.confirm(`"${product.name}" o'chirilsinmi? Uni qaytarib bo'lmaydi.`)) return; app.removeProduct(product.id); touch(); app.toast("success", "Mahsulot o'chirildi"); };
  const flip = (product: Product, on: boolean) => { app.upsertProduct({ ...product, active: on, draft: on ? false : product.draft }); touch(); };
  const edit = (product: Product) => router.push(window.matchMedia("(max-width: 767px)").matches ? `/kabinet/mahsulotlar?mahsulot=${product.id}` : `/kabinet/mahsulotlar?tahrir=${product.id}`);
  return (
    <div className="space-y-[16px] max-md:space-y-[12px] max-md:pb-[64px]">
      <PageHead icon={BoxBottle} title="Mahsulotlar" sub="Atir do'koningiz mahsulotlarini boshqaring. Yangi atirlar qo'shing, narx va omborni nazorat qiling." />
      <section className="relative flex min-h-[170px] items-center overflow-hidden rounded-[22px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_45%,#5a1d5f)] text-white shadow-[0_14px_34px_rgba(60,15,80,.2)] max-md:min-h-[130px]">
        <div className="relative z-10 px-[30px] max-md:px-[18px]">
          <h2 className="text-[36px] font-semibold tracking-[-0.03em] max-md:text-[22px]">Premium atirlar katalogi</h2>
          <ul className="mt-[10px] flex flex-wrap gap-x-[26px] gap-y-[6px] text-[17px] max-md:text-[13.5px]">{["Brend atirlar", "Turli hajmlar (50ml / 100ml)", "Chegirmalar va aksiyalar"].map((text) => <li key={text} className="flex items-center gap-[8px]"><Check className="size-[19px]" />{text}</li>)}</ul>
        </div>
        <img src="/design/atir/banner-katalog.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[58%] object-cover object-right [mask-image:linear-gradient(to_right,transparent,#000_14%)] max-md:w-[50%] max-md:opacity-40" />
      </section>
      {!goods.length ? <SampleOffer text="Hali atir qo'shilmagan. Birinchi atiringizni qo'shing yoki panelni namunada ko'ring." /> : null}
      <div className="grid grid-cols-[1.33fr_1.2fr_0.84fr_0.77fr_0.88fr] items-center gap-[14px] max-xl:grid-cols-3 max-md:grid-cols-2 max-md:gap-[10px]">
        <Stat icon={Box} label="Jami mahsulotlar" value={`${goods.length} ta`} />
        <Stat icon={ShoppingCart} label="Sotuvda" value={`${count("faol")} ta`} />
        <Stat icon={Clock} label="Qoralamada" value={`${count("qoralama")} ta`} className="max-md:hidden" />
        <button type="button" onClick={() => setState(state === "tugagan" ? "" : "tugagan")} className="text-left max-md:hidden"><Stat icon={CircleSlash} label="Tugagan" value={`${count("tugagan")} ta`} tone="!bg-[#fff0e6] !text-[#e9732b]" className={cn(state === "tugagan" && "ring-2 ring-[#e9732b]/40")} /></button>
        <Link href="/kabinet/mahsulotlar?yangi" className={cn(mainBtn, "h-[56px] px-[20px] text-[18px]", stickyPhone, "max-md:h-[54px]")}><Plus className="size-[22px]" />Mahsulot qo&apos;shish</Link>
      </div>
      {low ? <button type="button" onClick={() => setState("kam")} className="flex w-full items-center gap-[12px] rounded-[14px] border border-[#ffd9b8] bg-[#fff7ef] px-[16px] py-[10px] text-left text-[15px]"><Warehouse className="size-[20px] text-[#e9732b]" /><span className="flex-1"><b>{low} ta atir tugay deb qoldi.</b> Omborni to&apos;ldirish vaqti keldi.</span><span className="font-semibold text-[#c4610a]">Ko&apos;rish</span></button> : null}
      <div className="flex gap-[8px] overflow-x-auto md:hidden">{([["", `Barchasi (${goods.length})`], ["faol", `Faol (${count("faol")})`], ["nofaol", `Nofaol (${count("nofaol") + count("tugagan")})`], ["qoralama", `Qoralama (${count("qoralama")})`]] as const).map(([key, text]) => <button key={key} type="button" aria-pressed={state === key} onClick={() => { setState(key); setPage(1); }} className={cn("h-[40px] shrink-0 rounded-[12px] border px-[14px] text-[14.5px] font-medium", state === key ? "border-transparent bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white" : "border-[#eee5f5] bg-white")}>{text}</button>)}</div>
      <div className="flex flex-wrap gap-[12px] max-md:gap-[8px]">
        <label className="relative flex h-[50px] min-w-[260px] flex-1 items-center max-md:min-w-0"><Search className="pointer-events-none absolute left-[16px] size-[21px]" /><input type="search" aria-label="Qidirish" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Mahsulot nomi, brendi yoki kodi bo'yicha qidirish..." className="h-full w-full rounded-[13px] border border-[#ebe2f3] bg-white pl-[48px] pr-3 text-[15.5px] outline-none placeholder:text-[#6f6880] focus:border-[#8a3db0]" /></label>
        <Select icon={LayersIcon} label="Kategoriya" value={category} set={(value) => { setCategory(value); setPage(1); }} items={[["", "Barcha kategoriyalar"], ...categories.map((one) => [one, one] as [string, string])]} className="w-[288px] max-md:hidden" />
        <Select icon={Tag} label="Holat" value={state} set={(value) => { setState(value as State); setPage(1); }} items={[["", "Barcha holatlar"], ["faol", "Sotuvda"], ["nofaol", "Nofaol"], ["qoralama", "Qoralama"], ["tugagan", "Tugagan"], ["kam", "Kam qolgan"]]} className="w-[318px] max-md:hidden" />
        <div className="flex gap-[6px] max-md:hidden">{([[true, LayoutGrid, "Katak ko'rinish"], [false, List, "Ro'yxat ko'rinish"]] as const).map(([on, Icon, name]) => <button key={name} type="button" aria-label={name} aria-pressed={grid === on} onClick={() => { setGrid(on); setPage(1); }} className={cn("grid size-[50px] place-items-center rounded-[13px] border", grid === on ? "border-transparent bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white" : "border-[#ebe2f3] bg-white")}><Icon className="size-[23px]" /></button>)}</div>
      </div>
      {marked.length ? (
        <div className="flex flex-wrap items-center gap-[10px] rounded-[14px] bg-[#f4ecfb] px-[14px] py-[10px] text-[15px]">
          <b className="mr-auto">{marked.length} ta tanlandi</b>
          <button type="button" onClick={() => { for (const id of marked) { const one = goods.find((product) => product.id === id); if (one) app.upsertProduct({ ...one, active: true, draft: false }); } touch(); setMarked([]); }} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}>Sotuvga chiqarish</button>
          <button type="button" onClick={() => { for (const id of marked) { const one = goods.find((product) => product.id === id); if (one) app.upsertProduct({ ...one, active: false }); } touch(); setMarked([]); }} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}>Sotuvdan olish</button>
          <button type="button" onClick={() => { if (!window.confirm(`${marked.length} ta mahsulot o'chirilsinmi?`)) return; for (const id of marked) app.removeProduct(id); touch(); setMarked([]); }} className={cn(softBtn, "h-[38px] px-[14px] text-[14px] text-[#d3203f]")}><Trash2 className="size-4" />O&apos;chirish</button>
          <button type="button" aria-label="Tanlovni bekor qilish" onClick={() => setMarked([])} className="grid size-[34px] place-items-center rounded-full hover:bg-white"><X className="size-[18px]" /></button>
        </div>
      ) : null}
      {grid ? (
        <div className="grid grid-cols-4 gap-[14px] max-xl:grid-cols-3 max-md:grid-cols-2 max-md:gap-[10px]">
          {shown.map((product) => (
            <Card key={product.id} className="p-[10px]">
              <button type="button" onClick={() => edit(product)} className="relative block w-full"><Bottle src={product.image} size={0} className="aspect-square !h-auto !w-full rounded-[13px]" />{offOf(product) ? <Pill tone="pink" className="absolute left-[8px] top-[8px]">-{offOf(product)}%</Pill> : null}</button>
              <b className="mt-[10px] block truncate text-[16px] font-semibold">{product.name}</b>
              <span className="text-[14px] text-[#4f4860]">{metaOf(product)} • {product.stock} ta</span>
              <div className="mt-[6px] flex items-center gap-2"><b className="flex-1 text-[16px] font-bold text-[#6b2190]">{somText(product.salePrice || product.price)}</b><Switch on={product.active && !product.draft} set={(on) => flip(product, on)} name={`${product.name} sotuvda`} /></div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="overflow-hidden max-md:border-0 max-md:bg-transparent max-md:shadow-none">
          <div className="grid grid-cols-[34px_64px_minmax(190px,1.6fr)_minmax(150px,1fr)_160px_96px_100px_140px_96px] items-center gap-x-[10px] border-b border-[#f3edf8] bg-[#fbf7fe] px-[12px] py-[11px] text-[15px] font-semibold max-md:hidden">
            <input type="checkbox" aria-label="Hammasini tanlash" checked={Boolean(shown.length) && shown.every((product) => marked.includes(product.id))} onChange={(event) => setMarked(event.target.checked ? [...new Set([...marked, ...shown.map((product) => product.id)])] : [])} className="size-[20px] accent-[#6b2190]" />
            <span /><span>Mahsulot nomi</span><span>Kategoriya</span><span className="text-center">Narx</span><span className="text-center">Chegirma</span><span>Qoldiq</span><span>Holat</span><span className="text-center">Amallar</span>
          </div>
          {shown.map((product) => {
            const off = offOf(product);
            const few = !product.draft && product.stock <= (product.minStock ?? 3);
            const status = stateOf(product);
            return (
              <div key={product.id} className="grid grid-cols-[34px_64px_minmax(190px,1.6fr)_minmax(150px,1fr)_160px_96px_100px_140px_96px] items-center gap-x-[10px] border-b border-[#f6f1fa] px-[12px] py-[6px] last:border-0 max-md:mb-[10px] max-md:grid-cols-[70px_minmax(0,1fr)_auto_18px] max-md:gap-x-[8px] max-md:gap-y-[4px] max-md:rounded-[18px] max-md:border max-md:border-[#f0e8f6] max-md:bg-white max-md:p-[10px] max-md:shadow-[0_4px_16px_rgba(90,40,130,.06)]">
                <input type="checkbox" aria-label={`${product.name}ni tanlash`} checked={marked.includes(product.id)} onChange={(event) => setMarked(event.target.checked ? [...marked, product.id] : marked.filter((id) => id !== product.id))} className="size-[20px] accent-[#6b2190] max-md:hidden" />
                <button type="button" onClick={() => edit(product)} aria-label={`${product.name}ni ochish`} className="max-md:row-span-3"><span className="max-md:hidden"><Bottle src={product.image} size={56} /></span><span className="md:hidden"><Bottle src={product.image} size={70} className="!h-[84px]" /></span></button>
                <button type="button" onClick={() => edit(product)} className="min-w-0 text-left leading-[1.3] max-md:row-span-2"><b className="block truncate text-[17px] font-semibold max-md:whitespace-normal max-md:text-[15.5px]">{product.name}</b><span className="text-[15px] text-[#3d3650] max-md:text-[13.5px]">{metaOf(product)}</span></button>
                <span className="max-md:col-start-2 max-md:row-start-3"><Pill tone="purple" className="h-[34px] px-[12px] text-[15px] font-medium max-md:h-[26px] max-md:px-[9px] max-md:text-[12.5px]"><Gem className="size-[16px] max-md:hidden" />{product.category || "Boshqa"}</Pill></span>
                <b className="text-center text-[17px] font-semibold max-md:col-start-3 max-md:row-start-1 max-md:text-right max-md:text-[15px]">{somText(product.price)}</b>
                <span className="text-center max-md:col-start-3 max-md:row-start-2 max-md:text-right">{off ? <Pill tone="pink" className="h-[34px] px-[14px] text-[16px] max-md:h-[24px] max-md:px-[8px] max-md:text-[13px]">-{off}%</Pill> : <span className="text-[#9b93a8] max-md:hidden">—</span>}</span>
                <b className={cn("text-[17px] font-semibold max-md:hidden", few && "text-[#e0461f]")}>{product.stock} ta{few && product.stock > 0 ? <span className="block text-[12px] font-medium">kam qoldi</span> : null}</b>
                <div className="flex items-center gap-[10px] max-md:col-start-3 max-md:row-start-3 max-md:justify-self-end">{status === "qoralama" ? <Pill tone="orange">Qoralama</Pill> : status === "tugagan" ? <Pill tone="gray">Tugagan</Pill> : <><Switch on={product.active} set={(on) => flip(product, on)} name={`${product.name} sotuvda`} /><span className="text-[16px] font-medium max-md:hidden">{product.active ? "Faol" : "Nofaol"}</span></>}</div>
                <ChevronDown className="size-[19px] -rotate-90 md:hidden max-md:col-start-4 max-md:row-span-3 max-md:row-start-1 max-md:self-center" />
                <div className="flex justify-center gap-[6px] max-md:hidden"><button type="button" aria-label="Tahrirlash" onClick={() => edit(product)} className="grid size-[40px] place-items-center rounded-[10px] hover:bg-[#f6eefb]"><Pencil className="size-[21px]" /></button><button type="button" aria-label="O'chirish" onClick={() => remove(product)} className="grid size-[40px] place-items-center rounded-[10px] text-[#e0244a] hover:bg-[#fff3f5]"><Trash2 className="size-[21px]" /></button></div>
              </div>
            );
          })}
          {!shown.length ? <p className="px-6 py-14 text-center text-[16px] text-[#5f5870]">{goods.length ? "Bu bo'yicha atir topilmadi." : "Hali atir yo'q."}</p> : null}
          <Pager page={Math.min(page, pages)} pages={pages} set={setPage} total={<>Jami: <b>{rows.length}</b> ta mahsulot</>} />
        </Card>
      )}
      {grid ? <Pager page={Math.min(page, pages)} pages={pages} set={setPage} total={<>Jami: <b>{rows.length}</b> ta mahsulot</>} /> : null}
    </div>
  );
}

function Select({ icon: Icon, label, value, set, items, className }: { icon: Glyph; label: string; value: string; set: (value: string) => void; items: [string, string][]; className?: string }) {
  return (
    <label className={cn("relative flex h-[50px] items-center max-md:min-w-0 max-md:flex-1", className)}>
      <Icon className="pointer-events-none absolute left-[16px] size-[21px]" strokeWidth={1.7} />
      <select aria-label={label} value={value} onChange={(event) => set(event.target.value)} className="h-full w-full appearance-none rounded-[13px] border border-[#ebe2f3] bg-white pl-[50px] pr-[40px] text-[16px] outline-none focus:border-[#8a3db0]">{items.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>
      <ChevronDown className="pointer-events-none absolute right-[16px] size-[19px]" />
    </label>
  );
}
function LayersIcon({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth ?? 1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="m12 3 9 5-9 5-9-5Z" /><path d="m3 13 9 5 9-5" /></svg>;
}
function BoxBottle({ className, strokeWidth = 1.6 }: { className?: string; strokeWidth?: number }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><rect x="4" y="7" width="16" height="14" rx="2" /><path d="M10 3h4v4h-4zM9 12h6M12 10v5" /></svg>;
}

type Form = { name: string; category: string; brand: string; volume: string; concentration: string; price: string; off: number; stock: number; minStock: string; autoOut: boolean; description: string; active: boolean; featured: boolean; badge: string; tags: string[]; images: string[]; razliv: string[] };
const blank: Form = { name: "", category: "Erkak atirlari", brand: "Dior", volume: "100 ml", concentration: CONCENTRATIONS[0], price: "", off: 0, stock: 1, minStock: "3", autoOut: true, description: "", active: true, featured: false, badge: "", tags: [], images: [], razliv: ["", "", ""] };
/** Volumes poured from a bottle; the whole bottle joins them as "100 ml flakon" when it has a price too. */
const RAZLIV = ["10 ml", "20 ml", "30 ml"];

/** Adds a perfume or changes one, with a live card on the right as the site will show it. */
function GoodForm({ app, id }: { app: AtirApp; id: string }) {
  const router = useRouter();
  const touch = useTouch();
  const old = app.products.find((product) => product.id === id);
  const [form, setForm] = useState<Form>(() => old ? {
    name: old.name, category: old.category || CATEGORIES[0], brand: old.brand || "", volume: old.volume || old.sizes[0] || "100 ml", concentration: old.concentration || CONCENTRATIONS[0], price: old.portions?.length && !old.portions.some((one) => one.name === `${old.volume} flakon`) ? "" : spaced(old.price), razliv: RAZLIV.map((name) => { const found = old.portions?.find((one) => one.name === name); return found ? spaced(found.price) : ""; }), off: offOf(old), stock: old.stock, minStock: String(old.minStock ?? 3), autoOut: old.autoOut ?? true,
    description: old.description, active: old.active, featured: Boolean(old.featured), badge: old.badge ?? "", tags: old.tags ?? [], images: [old.image, ...(old.images ?? [])].filter(Boolean),
  } : blank);
  const [tag, setTag] = useState<string | null>(null);
  const [error, setError] = useState("");
  // Telefonda forma uch qadamda: asosiy, narx va ombor, sozlamalar.
  const [step, setStep] = useState(1);
  const on = (part: number) => (step === part ? "" : "max-md:hidden");
  const text = useRef<HTMLTextAreaElement>(null);
  const change = (patch: Partial<Form>) => { setForm((now) => ({ ...now, ...patch })); setError(""); };
  const bottle = digits(form.price);
  const poured = RAZLIV.map((name, index) => ({ name, price: digits(form.razliv[index]) })).filter((one) => one.price > 0);
  const price = bottle || (poured.length ? Math.min(...poured.map((one) => one.price)) : 0);
  const sale = form.off ? Math.round((price * (100 - form.off)) / 100 / 1000) * 1000 : 0;
  const upload = async (files: FileList | null) => {
    const list = [...(files ?? [])].slice(0, 6 - form.images.length);
    const shrunk = await Promise.all(list.map((file) => shrinkImage(file, 900)));
    change({ images: [...form.images, ...shrunk].slice(0, 6) });
  };
  const wrap = (left: string, right = left) => {
    const box = text.current;
    if (!box) return;
    const [from, to] = [box.selectionStart, box.selectionEnd];
    const value = form.description;
    change({ description: `${value.slice(0, from)}${left}${value.slice(from, to) || "matn"}${right}${value.slice(to)}`.slice(0, 1000) });
    requestAnimationFrame(() => box.focus());
  };
  const save = (draft: boolean) => {
    if (!form.name.trim()) return setError("Mahsulot nomini yozing");
    if (!draft && !price) return setError("Flakon yoki razliv narxini yozing");
    const out = form.autoOut && form.stock <= 0;
    const month = new Date(); month.setDate(month.getDate() + 30);
    const product: Product = {
      ...(old ?? { id: app.newId("atir"), sku: "", colors: [] }),
      name: form.name.trim(), category: form.category, brand: form.brand.trim(), volume: form.volume, concentration: form.concentration, sizes: [form.volume], price, salePrice: sale || undefined,
      stock: form.stock, minStock: Number(form.minStock) || 0, autoOut: form.autoOut, description: form.description.trim(), image: form.images[0] ?? "", images: form.images.slice(1),
      active: !draft && form.active && !out, draft, featured: form.featured, badge: form.badge, promo: form.badge === "Chegirma" || Boolean(sale), newTill: form.badge === "Yangi" ? month.toISOString().slice(0, 10) : old?.newTill, tags: form.tags,
      // made without a price in the wizard: the first price typed here shows on the site
      hidePrice: old?.hidePrice && !(old.price === 0 && price > 0) ? true : undefined,
      portions: poured.length ? [...poured, ...(bottle ? [{ name: `${form.volume} flakon`, price: bottle }] : [])] : undefined,
      sku: old?.sku || `${form.brand.slice(0, 3).toUpperCase()}-${form.volume.replace(/\D/g, "")}`,
      colors: old?.colors ?? [],
    };
    app.upsertProduct(product);
    touch();
    app.toast("success", draft ? "Qoralama saqlandi" : old ? "Mahsulot saqlandi" : out ? "Mahsulot qo'shildi, qoldiq 0 bo'lgani uchun sotuvda emas" : "Mahsulot qo'shildi");
    router.push("/kabinet/mahsulotlar");
  };
  const box = "rounded-[18px] border border-[#f0e8f6] bg-white p-[16px] shadow-[0_6px_24px_rgba(90,40,130,.06)]";
  return (
    <div className="relative space-y-[14px] max-md:pb-[70px]">
      {step < 3 ? <button type="button" onClick={() => { if (step === 1 && !form.name.trim()) { setError("Mahsulot nomini yozing"); return; } setStep(step + 1); window.scrollTo({ top: 0 }); }} className={cn(mainBtn, stickyPhone, "h-[54px] text-[18px] md:hidden")}>Keyingi qadam <ArrowLeft className="size-[21px] rotate-180" /></button> : null}
      {error && step < 3 ? <p role="alert" className="rounded-[12px] bg-[#ffe5e9] px-[14px] py-[10px] text-[15px] text-[#d3203f] md:hidden">{error}</p> : null}
      <img aria-hidden src="/design/atir/banner-mahsulot.jpg" alt="" className="pointer-events-none absolute -right-[22px] -top-[16px] h-[150px] w-[470px] object-cover [mask-image:linear-gradient(to_right,transparent,#000_30%)] max-xl:hidden" />
      <PhoneTop title={old ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"} back={() => (step > 1 ? setStep(step - 1) : router.push("/kabinet/mahsulotlar"))} />
      <ol className="flex items-start md:hidden">{["Asosiy ma'lumotlar", "Narx va ombor", "Sozlamalar"].map((name, index) => <li key={name} className="relative flex flex-1 flex-col items-center text-center text-[13.5px]">{index ? <span className={cn("absolute right-1/2 top-[19px] h-[2px] w-full", step > index ? "bg-[#8a3db0]" : "bg-[#e2d8ea]")} /> : null}<button type="button" onClick={() => setStep(index + 1)} className={cn("relative z-10 grid size-[38px] place-items-center rounded-full border-2 text-[16px] font-semibold", step === index + 1 ? "border-[#8a3db0] bg-[#7a2a9b] text-white" : step > index + 1 ? "border-[#8a3db0] bg-[#f4ecfb] text-[#6b2190]" : "border-[#d6cbe0] bg-white")}>{index + 1}</button><span className={cn("mt-[4px] leading-[1.2]", step === index + 1 && "font-semibold")}>{name}</span></li>)}</ol>
      <div className="relative flex items-center justify-between max-md:hidden"><Link href="/kabinet/mahsulotlar" className={cn(softBtn, "h-[44px] px-[16px] text-[16px] font-medium")}><ArrowLeft className="size-[20px]" />Mahsulotlarga qaytish</Link><span className="xl:hidden"><TopRight /></span></div>
      <div className="relative flex items-center gap-[18px] max-md:hidden"><IconTile icon={Box} size={64} className="bg-[linear-gradient(135deg,#8a3db0,#6b2190)] !text-white" /><div><h1 className="text-[32px] font-bold tracking-[-0.03em] max-md:text-[24px]">{old ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}</h1><p className="text-[17px] text-[#4f4860] max-md:text-[14.5px]">Do&apos;koningizga yangi atir mahsulotini qo&apos;shing.</p></div></div>
      <div className="grid grid-cols-[minmax(0,1fr)_465px] gap-[16px] max-xl:grid-cols-1">
        <div className="min-w-0 space-y-[14px]">
         <div className={cn("grid grid-cols-[385fr_475fr] gap-[14px] max-lg:grid-cols-1", on(1))}>
          <section className={box}>
            <Title icon={Info} title="Asosiy ma'lumotlar" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <div className="mt-[12px] space-y-[10px]">
              <Label text="Mahsulot nomi" must><input className={field} value={form.name} onChange={(event) => change({ name: event.target.value })} placeholder="Masalan: Dior Sauvage EDP 100 ml" /></Label>
              <Label text="Kategoriya" must><Drop value={form.category} set={(category) => change({ category })} items={CATEGORIES} icon /></Label>
              <div className="grid grid-cols-[1fr_1fr] gap-[12px]"><Label text="Brend" must><input className={field} list="atir-brands" value={form.brand} onChange={(event) => change({ brand: event.target.value })} /><datalist id="atir-brands">{BRANDS.map((one) => <option key={one} value={one} />)}</datalist></Label><Label text="Hajm (ml)" must><Drop value={form.volume} set={(volume) => change({ volume })} items={VOLUMES} /></Label></div>
              <Label text="Konsentratsiya" must><Drop value={form.concentration} set={(concentration) => change({ concentration })} items={CONCENTRATIONS} /></Label>
            </div>
          </section>
          <section className={box}>
            <Title icon={ImagePlus} title="Mahsulot rasmlari" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <div className="mt-[12px] grid grid-cols-[1.4fr_0.6fr_0.6fr] grid-rows-2 gap-[10px]">
              <div className="relative row-span-2 overflow-hidden rounded-[14px] bg-[#f6f1fa]">{form.images[0] ? <img src={form.images[0]} alt="Asosiy rasm" className="aspect-[0.86] size-full object-cover" /> : <span className="grid aspect-[0.86] place-items-center text-[#9b7bb3]"><Perfume className="size-[70px]" strokeWidth={1.1} /></span>}<span className="absolute right-[8px] top-[8px] rounded-full bg-[#f4e6fd] px-[10px] py-[3px] text-[13px] font-medium text-[#6b2190]">Asosiy rasm</span></div>
              {form.images.slice(1, 4).map((src, index) => <div key={index} className="group relative overflow-hidden rounded-[12px] bg-[#f6f1fa]"><img src={src} alt="" className="aspect-square size-full object-cover" /><span className="absolute inset-0 hidden items-center justify-center gap-1 bg-black/40 group-hover:flex"><button type="button" onClick={() => change({ images: [src, ...form.images.filter((one) => one !== src)] })} className="rounded-full bg-white px-2 py-1 text-[12px] font-semibold">Asosiy</button><button type="button" aria-label="O'chirish" onClick={() => change({ images: form.images.filter((one) => one !== src) })} className="grid size-[26px] place-items-center rounded-full bg-white text-[#d3203f]"><X className="size-4" /></button></span></div>)}
              {form.images.length < 6 ? <label className="grid cursor-pointer place-items-center rounded-[12px] border-2 border-dashed border-[#d9c2ec] p-1 text-center hover:bg-[#faf4fe]"><span><ImagePlus className="mx-auto size-[30px] text-[#7a2a9b]" strokeWidth={1.5} /><b className="mt-1 block text-[14px] font-semibold">Rasm yuklash</b><span className="text-[11.5px] text-[#5f5870]">JPG, PNG (maks. 5 MB)</span></span><input type="file" accept="image/*" multiple className="sr-only" onChange={(event) => { void upload(event.target.files); event.target.value = ""; }} /></label> : null}
            </div>
            {form.images[0] ? <button type="button" onClick={() => change({ images: form.images.slice(1) })} className="mt-[8px] text-[13.5px] text-[#d3203f]">Asosiy rasmni o&apos;chirish</button> : null}
          </section>
         </div>
         <div className={cn("grid grid-cols-[480fr_380fr] gap-[14px] max-lg:grid-cols-1", on(2))}>
          <section className={box}>
            <Title icon={Tag} title="Narx va chegirma" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <div className="mt-[12px] grid grid-cols-[1.15fr_0.8fr_1.15fr] gap-[10px] max-md:grid-cols-2">
              <Label text="Flakon narxi" must={!poured.length}><span className="relative flex items-center"><input className={cn(field, "pr-[46px]")} inputMode="numeric" value={form.price} onChange={(event) => change({ price: spaced(digits(event.target.value)) === "0" ? "" : spaced(digits(event.target.value)) })} placeholder="1 890 000" /><span className="absolute right-[12px] text-[14px] text-[#5f5870]">so&apos;m</span></span></Label>
              <Label text="Chegirma"><span className="flex h-[44px] items-center rounded-[11px] border border-[#e6ddef]"><button type="button" aria-label="Kamaytirish" onClick={() => change({ off: Math.max(0, form.off - 5) })} className="grid h-full w-[34px] place-items-center"><Minus className="size-4" /></button><input aria-label="Chegirma foizi" inputMode="numeric" value={form.off} onChange={(event) => change({ off: Math.min(90, Number(event.target.value.replace(/\D/g, "")) || 0) })} className="w-0 flex-1 text-center text-[15px] outline-none" /><span className="pr-[10px] text-[14px]">%</span></span></Label>
              <Label text="Chegirmali narx" hint="(avto)" className="[&>span:first-child]:whitespace-nowrap"><span className="flex h-[44px] items-center justify-center whitespace-nowrap rounded-[11px] bg-[#f4ecfb] text-[16px] font-bold text-[#6b2190]">{sale ? somText(sale) : "—"}</span></Label>
            </div>
          </section>
          <section className={box}>
            <Title icon={Warehouse} title="Ombor (qoldiq)" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <div className="mt-[12px] grid grid-cols-[1.2fr_1fr] gap-[12px]">
              <Label text="Qoldiq soni" must><span className="flex h-[44px] items-center rounded-[11px] border border-[#e6ddef]"><input aria-label="Qoldiq soni" inputMode="numeric" value={form.stock} onChange={(event) => change({ stock: Number(event.target.value.replace(/\D/g, "").slice(0, 5)) || 0 })} className="w-0 flex-1 pl-[12px] text-[15px] outline-none" /><button type="button" aria-label="Kamaytirish" onClick={() => change({ stock: Math.max(0, form.stock - 1) })} className="grid h-full w-[38px] place-items-center border-l border-[#e6ddef]"><Minus className="size-4" /></button><button type="button" aria-label="Ko'paytirish" onClick={() => change({ stock: form.stock + 1 })} className="grid h-full w-[38px] place-items-center border-l border-[#e6ddef]"><Plus className="size-4" /></button></span></Label>
              <Label text="Minimal qoldiq" hint="ogohlantirish"><input className={field} inputMode="numeric" value={form.minStock} onChange={(event) => change({ minStock: event.target.value.replace(/\D/g, "").slice(0, 4) })} /></Label>
            </div>
            <div className="mt-[12px] flex items-center gap-3 text-[15px]"><span className="flex-1">Ombor tugaganda avtomatik &quot;Tugagan&quot; qilish</span><Switch purple on={form.autoOut} set={(autoOut) => change({ autoOut })} name="Avtomatik tugagan" /></div>
          </section>
         </div>
          <section className={cn(box, on(2))}>
            <Title icon={PerfumeIcon} title="Razliv narxlari (ixtiyoriy)" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <p className="mt-[6px] text-[14.5px] text-[#5f5870]">Atirni quyib sotsangiz, hajmlar narxini yozing. 1 ml narxi va foyda foizi saytda o&apos;zi hisoblanadi.</p>
            <div className="mt-[12px] grid grid-cols-3 gap-[10px]">
              {RAZLIV.map((name, index) => <Label key={name} text={name}><input className={field} aria-label={`Razliv ${name} narxi, so'm`} inputMode="numeric" value={form.razliv[index]} onChange={(event) => { const next = digits(event.target.value); change({ razliv: form.razliv.map((one, at) => (at === index ? (next ? spaced(next) : "") : one)) }); }} placeholder={["200 000", "335 000", "455 000"][index]} /></Label>)}
            </div>
          </section>
          <section className={cn(box, on(1))}>
            <Title icon={FileText} title="Tavsif" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <div className="mt-[10px] rounded-[12px] border border-[#e6ddef] focus-within:border-[#8a3db0]">
              <div className="flex gap-[4px] border-b border-[#f0e8f6] px-[8px] py-[6px]">{([[Bold, "Qalin", "**"], [Italic, "Qiya", "_"], [Underline, "Tagiga chizilgan", "__"]] as const).map(([Icon, name, mark]) => <button key={name} type="button" aria-label={name} onClick={() => wrap(mark)} className="grid size-[34px] place-items-center rounded-[8px] hover:bg-[#f6eefb]"><Icon className="size-[18px]" /></button>)}<span className="mx-1 w-px bg-[#eee5f5]" /><button type="button" aria-label="Ro'yxat" onClick={() => wrap("\n• ", "")} className="grid size-[34px] place-items-center rounded-[8px] hover:bg-[#f6eefb]"><List className="size-[18px]" /></button><button type="button" aria-label="Raqamli ro'yxat" onClick={() => wrap("\n1. ", "")} className="grid size-[34px] place-items-center rounded-[8px] hover:bg-[#f6eefb]"><ListOrdered className="size-[18px]" /></button><button type="button" aria-label="Havola" onClick={() => wrap("[", "](https://)")} className="grid size-[34px] place-items-center rounded-[8px] hover:bg-[#f6eefb]"><Link2 className="size-[18px]" /></button></div>
              <textarea ref={text} aria-label="Tavsif" rows={4} value={form.description} onChange={(event) => change({ description: event.target.value.slice(0, 1000) })} placeholder="Hid, ohanglar, kimga mos keladi..." className="block w-full resize-y rounded-b-[12px] px-[14px] py-[10px] text-[15.5px] leading-[1.5] outline-none" />
              <div className="px-[14px] pb-[8px] text-right text-[13.5px] text-[#5f5870]">{form.description.length} / 1000</div>
            </div>
          </section>
        </div>
        <div className={cn("space-y-[14px]", on(3))}>
          <section className={box}>
            <Title icon={Eye} title="Oldindan ko'rish" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <div className="mt-[12px] flex gap-[16px] rounded-[16px] bg-[#fbf7fe] p-[12px]">
              <Bottle src={form.images[0]} size={180} className="!h-[230px] !w-[180px] rounded-[14px] max-md:!h-[160px] max-md:!w-[120px]" />
              <div className="min-w-0 flex-1 space-y-[10px]">
                <b className="block text-[22px] font-bold leading-[1.2] tracking-[-0.02em]">{form.name || "Mahsulot nomi"}</b>
                {form.brand ? <Pill>{form.brand}</Pill> : null}
                <div className="flex items-center gap-[8px] text-[15px]"><Perfume className="size-[18px]" />{form.category}</div>
                <div className="flex items-center gap-[8px] text-[15px]"><Sparkles className="size-[18px]" />{short(form.concentration)} • {form.volume}</div>
                {sale ? <div className="flex items-center gap-[10px]"><s className="text-[17px] text-[#5f5870]">{somText(price)}</s><Pill tone="pink">-{form.off}%</Pill></div> : null}
                <b className="block text-[28px] font-bold tracking-[-0.03em]">{price ? somText(sale || price) : "— so'm"}</b>
              </div>
            </div>
          </section>
          <section className={box}>
            <Title icon={Settings2} title="Qo'shimcha sozlamalar" className="[&_h2]:text-[19px] [&>span]:!size-[36px] [&>span]:!bg-transparent" />
            <div className="mt-[12px] space-y-[12px] text-[15.5px]">
              <div className="flex items-center gap-[12px]"><ShoppingCart className="size-[20px]" /><span className="flex-1">Sotuvda ko&apos;rsatish</span><Switch purple on={form.active} set={(active) => change({ active })} name="Sotuvda ko'rsatish" /></div>
              <div className="flex items-center gap-[12px]"><Sparkles className="size-[20px]" /><span className="flex-1">Bosh sahifada tavsiya etish</span><Switch purple on={form.featured} set={(featured) => change({ featured })} name="Bosh sahifada tavsiya etish" /></div>
              <div className="flex items-center gap-[12px]"><Tag className="size-[20px]" /><span className="flex-1 leading-[1.3]">Aksiya belgisi<br /><span className="text-[13.5px] text-[#5f5870]">(Masalan: &quot;Yangi&quot;, &quot;Chegirma&quot;)</span></span><span className="w-[130px]"><Drop value={form.badge} set={(badge) => change({ badge })} items={BADGES} names={{ "": "Yo'q" }} /></span></div>
              <div><div className="flex items-center gap-[12px]"><Tag className="size-[20px]" />Hid oilasi va teglar</div><div className="mt-[8px] flex flex-wrap gap-[8px] pl-[32px]" role="group" aria-label="Hid oilasi">{SCENTS.map(([id, name]) => { const on = form.tags.includes(name); return <button key={id} type="button" aria-pressed={on} onClick={() => change({ tags: on ? form.tags.filter((tag) => tag !== name) : [...form.tags, name] })} className={cn("h-[34px] rounded-[9px] border px-[12px] text-[14px] font-medium", on ? "border-[#4b1457] bg-[#4b1457] text-white" : "border-[#ddd3e6] bg-white")}>{name}</button>; })}</div><div className="mt-[8px] flex flex-wrap items-center gap-[8px] pl-[32px]">{form.tags.filter((one) => !SCENTS.some(([, name]) => name === one)).map((one) => <span key={one} className="inline-flex h-[32px] items-center gap-[6px] rounded-[9px] bg-[#f4ecfb] px-[10px] text-[14px] font-medium">{one}<button type="button" aria-label={`${one} tegini olib tashlash`} onClick={() => change({ tags: form.tags.filter((tag) => tag !== one) })}><X className="size-[14px]" /></button></span>)}{tag === null ? <button type="button" onClick={() => setTag("")} className={cn(softBtn, "h-[34px] px-[12px] text-[14px] font-medium")}><Plus className="size-[16px]" />Teg qo&apos;shish</button> : <form onSubmit={(event) => { event.preventDefault(); const value = tag.trim(); if (value && !form.tags.includes(value)) change({ tags: [...form.tags, value] }); setTag(null); }}><input autoFocus aria-label="Yangi teg" value={tag} onBlur={() => setTag(null)} onChange={(event) => setTag(event.target.value.slice(0, 20))} className={cn(field, "h-[34px] w-[130px]")} /></form>}</div></div>
            </div>
          </section>
          {error ? <p role="alert" className="rounded-[12px] bg-[#ffe5e9] px-[14px] py-[10px] text-[15px] text-[#d3203f]">{error}</p> : null}
          <div className="grid grid-cols-[0.8fr_1.2fr] gap-[12px] max-md:pb-[64px]">
            <button type="button" onClick={() => save(true)} className={cn(softBtn, "h-[56px] text-[17px] font-medium")}><FileText className="size-[21px]" />Qoralama saqlash</button>
            <button type="button" onClick={() => save(false)} className={cn(mainBtn, "h-[56px] text-[18px]")}><Check className="size-[22px]" />{old ? "Saqlash" : "Mahsulotni qo'shish"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One perfume at a glance on a phone: pictures, price and the switches the owner needs most. */
function GoodView({ app, id }: { app: AtirApp; id: string }) {
  const router = useRouter();
  const touch = useTouch();
  const site = useSite();
  const product = app.products.find((one) => one.id === id);
  const [index, setIndex] = useState(0);
  if (!product) return <div className="grid min-h-[50vh] place-items-center text-[17px]"><span>Mahsulot topilmadi.<Link href="/kabinet/mahsulotlar" className="mt-3 block font-semibold text-[#6b2190]">Mahsulotlarga qaytish</Link></span></div>;
  const pictures = [product.image, ...(product.images ?? [])].filter(Boolean);
  const off = offOf(product);
  const sold = app.orders.filter((order) => order.status !== "bekor" && order.items.some((item) => item.name.startsWith(product.name))).length;
  const row = "flex min-h-[52px] items-center gap-[14px] border-b border-[#f3edf8] px-[14px] text-[16px] last:border-0";
  return (
    <div className="mx-auto max-w-[560px] space-y-[14px] max-md:pb-[70px]">
      <PhoneTop title="Mahsulot haqida" back="/kabinet/mahsulotlar" />
      <Link href="/kabinet/mahsulotlar" className={cn(softBtn, "h-[44px] px-[16px] text-[16px] font-medium max-md:hidden")}><ArrowLeft className="size-[20px]" />Mahsulotlarga qaytish</Link>
      <div className="relative overflow-hidden rounded-[20px] bg-[#f3ecfa]">
        <div className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]" onScroll={(event) => setIndex(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}>{(pictures.length ? pictures : [""]).map((src, number) => <div key={number} className="relative aspect-[1.75] w-full shrink-0 snap-center overflow-hidden bg-[linear-gradient(160deg,#f6f0fc,#e6d6f3)]">{src ? <Slide src={src} name={product.name} /> : <span className="grid size-full place-items-center text-[#c9a6e4]"><Perfume className="size-[80px]" strokeWidth={1} /></span>}</div>)}</div>
        <span className="absolute left-[12px] top-[12px] inline-flex h-[30px] items-center gap-[7px] rounded-full bg-white px-[12px] text-[14px] font-medium"><span className={cn("size-[9px] rounded-full", product.active ? "bg-[#22b14c]" : "bg-[#a29bb0]")} />{product.draft ? "Qoralama" : product.active ? "Faol" : "Nofaol"}</span>
        {pictures.length > 1 ? <span className="absolute right-[12px] top-[12px] rounded-full bg-black/45 px-[10px] py-[3px] text-[13.5px] text-white">{index + 1}/{pictures.length}</span> : null}
      </div>
      {pictures.length > 1 ? <div className="flex justify-center gap-[7px]">{pictures.map((_, number) => <span key={number} className={cn("size-[8px] rounded-full", number === index ? "bg-[#7a2a9b]" : "bg-[#ddd2e6]")} />)}</div> : null}
      <div><h2 className="text-[27px] font-bold tracking-[-0.03em]">{product.name}</h2><p className="text-[16px] text-[#4f4860]">{product.brand ? `${product.brand} • ` : ""}{product.category}</p><div className="mt-[4px] flex items-center gap-[10px]"><b className="text-[25px] font-bold text-[#6b2190]">{somText(product.salePrice || product.price)}</b>{off ? <s className="text-[16px] text-[#7d7590]">{somText(product.price)}</s> : null}</div></div>
      <Card className="overflow-hidden">
        <button type="button" onClick={() => router.push(`/kabinet/mahsulotlar?tahrir=${product.id}`)} className={cn(row, "w-full text-left")}><Gem className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Kategoriya</span><span>{product.category}</span><ChevronDown className="size-[18px] -rotate-90" /></button>
        <button type="button" onClick={() => router.push(`/kabinet/mahsulotlar?tahrir=${product.id}`)} className={cn(row, "w-full text-left")}><Box className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Hajm</span><span>{metaOf(product)}</span><ChevronDown className="size-[18px] -rotate-90" /></button>
        <button type="button" onClick={() => router.push(`/kabinet/mahsulotlar?tahrir=${product.id}`)} className={cn(row, "w-full text-left")}><Warehouse className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Qoldiq miqdor</span><span className={cn(product.stock <= (product.minStock ?? 3) && "font-semibold text-[#e0461f]")}>{product.stock} ta</span><ChevronDown className="size-[18px] -rotate-90" /></button>
        <div className={row}><Tag className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Chegirma</span>{off ? <Pill tone="pink">-{off}%</Pill> : <span className="text-[#7d7590]">Yo&apos;q</span>}</div>
        <div className={row}><ShoppingCart className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Buyurtmalar</span><span>{sold} ta</span></div>
        <div className={row}><Sparkles className="size-[21px] text-[#7a2a9b]" /><span className="flex-1">Holat (sotuvda)</span><Switch on={product.active && !product.draft} set={(active) => { app.upsertProduct({ ...product, active, draft: active ? false : product.draft }); touch(); }} name="Sotuvda" /></div>
      </Card>
      <div className={cn("flex gap-[10px]", stickyPhone)}><Link href={`/kabinet/mahsulotlar?tahrir=${product.id}`} className={cn(mainBtn, "h-[54px] flex-1 text-[18px]")}><Pencil className="size-[20px]" />Tahrirlash</Link><a href={`/s/${site.slug}`} target="_blank" rel="noreferrer" aria-label="Saytda ko'rish" className={cn(softBtn, "size-[54px] px-0")}><ExternalLinkIcon /></a></div>
    </div>
  );
}
function ExternalLinkIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[22px]" aria-hidden><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>;
}

function Drop({ value, set, items, icon, names = {} }: { value: string; set: (value: string) => void; items: string[]; icon?: boolean; names?: Record<string, string> }) {
  return (
    <span className="relative flex h-[44px] items-center">
      {icon ? <Perfume className="pointer-events-none absolute left-[13px] size-[19px]" /> : null}
      <select value={value} onChange={(event) => set(event.target.value)} className={cn("h-full w-full appearance-none rounded-[11px] border border-[#e6ddef] bg-white pr-[36px] text-[15px] outline-none focus:border-[#8a3db0]", icon ? "pl-[42px]" : "pl-[12px]")}>{(items.includes(value) ? items : [value, ...items]).map((one) => <option key={one} value={one}>{names[one] ?? one}</option>)}</select>
      <ChevronDown className="pointer-events-none absolute right-[12px] size-[18px]" />
    </span>
  );
}

/** A wide photo fills the slide; a square or tall one sits whole on a soft stage, so the bottle is never cut. */
function Slide({ src, name }: { src: string; name: string }) {
  const [wide, setWide] = useState(false);
  return <img src={src} alt={name} onLoad={(event) => setWide(event.currentTarget.naturalWidth / event.currentTarget.naturalHeight > 1.4)} className={wide ? "size-full object-cover" : "mx-auto my-[5%] h-[90%] w-auto rounded-[16px] object-contain shadow-[0_10px_30px_rgba(80,30,120,.18)]"} />;
}
