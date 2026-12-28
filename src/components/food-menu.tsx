"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight, Camera, Check, CircleDollarSign, Clock, Copy, Download, Eye, EyeOff, FileText, Image as ImageIcon, LayoutGrid, List, Monitor, MoreHorizontal, Pencil, Plus, Search, Settings, Hamburger, ShoppingBag, ShoppingCart, Soup, Trash2, Upload, X, ArrowLeft, SlidersHorizontal,
} from "lucide-react";
import { Card, FoodHead, Title } from "./food-admin";
import { AddBtn, BackHead, Stepper, Choice, Field, Page, Toggle, box, digits, plainButton, redButton, spaced, useMenu } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { downloadTable } from "@/lib/device";
import { iconOf, readTable, type Category } from "@/lib/goods";
import { som } from "@/lib/format";
import { shrinkImage } from "@/lib/image";
import { discountOf } from "@/lib/section-presets";
import { cn } from "@/lib/cn";
import type { Extra, Product } from "@/lib/data/types";

const BLANK = "/design/st/blank.svg";
const PREPS = ["5 – 10 daqiqa", "10 – 15 daqiqa", "15 – 20 daqiqa", "20 – 30 daqiqa", "30 – 45 daqiqa", "45 – 60 daqiqa"];

/** One dish while it is being edited. */
function useDish(existing: Product | undefined, category: string) {
  const menu = useMenu();
  const { toast, newId } = useApp();
  const [draft, setDraft] = useState<Product>(existing ?? { id: "", name: "", sku: "", category, price: 0, stock: 10, active: true, image: "", description: "", sizes: [], colors: [] });
  const [off, setOff] = useState(existing ? discountOf(existing) : 0);
  const [sized, setSized] = useState(Boolean(existing?.portions?.length));
  const [portions, setPortions] = useState<Extra[]>(existing?.portions ?? (existing?.sizes.length ? existing.sizes.map((name) => ({ name, price: existing.price })) : [{ name: "Kichik", price: 0 }, { name: "O'rta", price: 0 }, { name: "Katta", price: 0 }]));
  const patch = (next: Partial<Product>) => setDraft((old) => ({ ...old, ...next }));
  const real = portions.filter((item) => item.name.trim() && item.price);
  const price = sized ? real[0]?.price ?? 0 : draft.price;
  const sale = off && price ? Math.round((price * (100 - off)) / 10_000) * 100 : 0;
  const photos = [draft.image, ...(draft.images ?? [])].filter(Boolean);
  const setPhotos = (list: string[]) => patch({ image: list[0] ?? "", images: list.slice(1) });

  const load = async (files: FileList | null, replace = false) => {
    const ready: string[] = [];
    for (const file of [...(files ?? [])].filter((one) => one.type.startsWith("image/")).slice(0, 3)) {
      if (file.size > 15_000_000) { toast("error", "Rasm juda katta (15 MB dan kichik bo'lsin)"); continue; }
      const image = await shrinkImage(file, 700).catch(() => "");
      if (image) ready.push(image);
      else toast("error", "Rasm ochilmadi. JPG, PNG yoki WebP tanlang");
    }
    if (!ready.length) return;
    setDraft((old) => {
      const now = [old.image, ...(old.images ?? [])].filter((one) => one && one !== BLANK);
      const next = (replace ? [...ready, ...now.slice(1)] : [...now, ...ready]).slice(0, 3);
      return { ...old, image: next[0], images: next.slice(1) };
    });
  };

  const save = (active = draft.active) => {
    if (!draft.name.trim()) { toast("error", "Taom nomini yozing"); return false; }
    if (!price) { toast("error", sized ? "Kamida bitta o'lcham narxini yozing" : "Narxini yozing"); return false; }
    if (sized && new Set(real.map((item) => item.name.trim())).size < real.length) { toast("error", "O'lcham nomlari bir xil bo'lmasin"); return false; }
    const extras = (draft.extras ?? []).filter((item) => item.name.trim());
    menu.save({
      ...draft, id: draft.id || newId("p"), name: draft.name.trim(), category: draft.category.trim() || "Boshqa", price, salePrice: sale || undefined, active, image: draft.image || BLANK,
      sku: draft.sku || `T-${String(menu.products.length + 1).padStart(3, "0")}`, portions: sized ? real.map((item) => ({ ...item, name: item.name.trim() })) : undefined, extras: extras.length ? extras : undefined,
    });
    return true;
  };
  return { draft, patch, off, setOff, sized, setSized, portions, setPortions, price, sale, photos, setPhotos, load, save };
}
type Dish = ReturnType<typeof useDish>;

function Money({ value, set, label }: { value: number; set: (value: number) => void; label: string }) {
  return (
    <span className={cn(box, "flex h-[46px] items-center")}>
      <input aria-label={label} inputMode="numeric" value={spaced(value)} placeholder="0" onChange={(event) => set(digits(event.target.value))} className="w-full min-w-0 flex-1 bg-transparent outline-none" />
      <span className="pl-2 text-[14.5px] text-muted">so&apos;m</span>
    </span>
  );
}

function CategorySelect({ dish }: { dish: Dish }) {
  const titles = useMenu().list.map((item) => item.title);
  const now = dish.draft.category;
  return (
    <select aria-label="Kategoriya" value={now} onChange={(event) => dish.patch({ category: event.target.value })} className={cn(box, "h-[46px]")}>
      {now ? null : <option value="">Tanlang</option>}
      {now && !titles.includes(now) ? <option>{now}</option> : null}
      {titles.map((title) => <option key={title}>{title}</option>)}
    </select>
  );
}

function Percent({ dish }: { dish: Dish }) {
  return (
    <span className={cn(box, "flex h-[46px] items-center")}>
      <input aria-label="Chegirma" inputMode="numeric" value={dish.off || ""} placeholder="0" onChange={(event) => dish.setOff(Math.min(90, digits(event.target.value)))} className="w-full min-w-0 flex-1 bg-transparent outline-none" />%
    </span>
  );
}

function Prep({ dish }: { dish: Dish }) {
  const now = dish.draft.prep ?? "";
  return (
    <select aria-label="Tayyorlash vaqti" value={now} onChange={(event) => dish.patch({ prep: event.target.value || undefined })} className={cn(box, "h-[46px]")}>
      <option value="">Ko&apos;rsatilmasin</option>
      {now && !PREPS.includes(now) ? <option>{now}</option> : null}
      {PREPS.map((item) => <option key={item}>{item}</option>)}
    </select>
  );
}

/** Paid extras. Those already used on other dishes are offered with one tap. */
function Extras({ dish }: { dish: Dish }) {
  const { products } = useMenu();
  const { toast } = useApp();
  const [form, setForm] = useState<Extra | null>(null);
  const mine = dish.draft.extras ?? [];
  const others = [...new Map(products.flatMap((product) => product.extras ?? []).map((item) => [item.name, item])).values()].filter((item) => !mine.some((one) => one.name === item.name));
  const set = (extras: Extra[]) => dish.patch({ extras });
  const add = () => {
    const name = form?.name.trim() ?? "";
    if (!name) { toast("error", "Qo'shimcha nomini yozing"); return; }
    if (mine.some((item) => item.name === name)) { toast("error", "Bu qo'shimcha bor"); return; }
    set([...mine, { name, price: form?.price ?? 0 }]);
    setForm(null);
  };
  return (
    <div>
      {mine.length || others.length ? (
        <ul className="divide-y divide-line/60 rounded-[12px] border border-line">
          {[...mine.map((item) => [item, true] as const), ...others.map((item) => [item, false] as const)].map(([item, on]) => (
            <li key={item.name}>
              <label className="flex min-h-[42px] cursor-pointer items-center gap-3 px-3 text-[14.5px]">
                <input type="checkbox" checked={on} onChange={() => set(on ? mine.filter((one) => one !== item) : [...mine, item])} className="size-[19px] accent-[var(--food)]" />
                <span className="flex-1 text-ink">{item.name}</span>
                <b className="whitespace-nowrap rounded-full bg-[#ffe9e3] px-2.5 py-0.5 text-[13.5px] text-[#b4230c]">+ {som(item.price)}</b>
              </label>
            </li>
          ))}
        </ul>
      ) : null}
      {form ? (
        <div className="mt-2 space-y-2 rounded-[12px] bg-[#fff6f2] p-2.5">
          <input autoFocus aria-label="Qo'shimcha nomi" placeholder="Masalan: pishloq" maxLength={60} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} onKeyDown={(event) => { if (event.key === "Enter") add(); }} className={cn(box, "h-[44px]")} />
          <div className="flex gap-2">
            <Money label="Qo'shimcha narxi" value={form.price} set={(price) => setForm({ ...form, price })} />
            <button type="button" data-extra-ok onClick={add} className={cn(redButton, "h-[46px] shrink-0 px-4")}><Check className="size-5" /> Qo&apos;shish</button>
          </div>
        </div>
      ) : (
        <button type="button" data-extra onClick={() => setForm({ name: "", price: 0 })} className="mt-2 flex h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-[color:var(--food)] text-[14.5px] font-semibold text-[color:var(--food)]"><Plus className="size-5" /> Yangi qo&apos;shimcha</button>
      )}
    </div>
  );
}

function Portions({ dish }: { dish: Dish }) {
  const change = (index: number, next: Partial<Extra>) => dish.setPortions(dish.portions.map((item, at) => (at === index ? { ...item, ...next } : item)));
  return (
    <div className="space-y-2">
      {dish.portions.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <span className="w-[38%] shrink-0"><input aria-label={`${index + 1}-o'lcham nomi`} maxLength={40} value={item.name} onChange={(event) => change(index, { name: event.target.value })} className={cn(box, "h-[46px]")} /></span>
          <Money label={`${index + 1}-o'lcham narxi`} value={item.price} set={(price) => change(index, { price })} />
          <button type="button" aria-label="O'lchamni o'chirish" onClick={() => dish.setPortions(dish.portions.filter((_, at) => at !== index))} className="grid size-9 shrink-0 place-items-center text-muted"><Trash2 className="size-[18px]" /></button>
        </div>
      ))}
      <button type="button" onClick={() => dish.setPortions([...dish.portions, { name: "", price: 0 }])} className="flex h-9 items-center gap-1.5 text-[14.5px] font-semibold text-[color:var(--food)]"><Plus className="size-4" /> O&apos;lcham qo&apos;shish</button>
    </div>
  );
}

function FilePick({ onFiles, multiple, className, children }: { onFiles: (files: FileList | null) => void; multiple?: boolean; className: string; children: React.ReactNode }) {
  return (
    <label className={cn("cursor-pointer focus-within:ring-2 focus-within:ring-[color:var(--food)]", className)}>
      {children}
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} onChange={(event) => { onFiles(event.target.files); event.target.value = ""; }} className="sr-only" />
    </label>
  );
}

/* ---------------------------------------------------------------- Menyu */

const cost = (product: Product) => product.salePrice || product.price;

function Badge({ product }: { product: Product }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] font-semibold", product.active ? "bg-[#dcf6e5] text-[#0b7431]" : "bg-[#e8e9f1] text-[#555a70]")}>
      <span className={cn("size-2 rounded-full", product.active ? "bg-[#16a34a]" : "bg-[#8d92a8]")} />{product.active ? "Faol" : "Nofaol"}
    </span>
  );
}

/** A category by its own picture. The sign stands in while there is no picture, or when the owner picked one. */
function CatMark({ item }: { item: Pick<Category, "title" | "icon" | "image"> }) {
  const frame = "grid size-[46px] shrink-0 place-items-center overflow-hidden rounded-[11px]";
  if (!item.title) return <span aria-hidden className={cn(frame, "bg-[#fff1e8]")}><LayoutGrid className="size-[24px] text-[#f05a00]" /></span>;
  if (item.icon || !item.image || item.image === BLANK) return <span aria-hidden className={cn(frame, "bg-[#fbf3ee] text-[27px] leading-none")}>{iconOf(item)}</span>;
  return <span aria-hidden className={cn(frame, "border border-line/70 bg-white")}><img src={item.image} alt="" className="size-full object-cover" /></span>;
}

export function FoodMenu() {
  const menu = useMenu();
  const { toast, newId, orders } = useApp();
  const [category, setCategory] = useState("");
  const [state, setState] = useState<"all" | "on" | "off">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("new");
  const [table, setTable] = useState(false);
  const [pick, setPick] = useState("");
  const [sheet, setSheet] = useState(false);
  const [more, setMore] = useState("");
  const [drop, setDrop] = useState("");
  const [full, setFull] = useState(false);
  const [kinds, setKinds] = useState(false);
  const [tools, setTools] = useState(false);
  /** Phone: the second screen, one category or the whole list as cards. */
  // Telefonda ham kategoriyalar va taomlar bitta ekranda turadi (dizayn bo'yicha).
  const inside = false && (full || Boolean(category));
  const sold = new Map<string, number>();
  for (const order of orders) if (order.status !== "bekor") for (const item of order.items) sold.set(item.name, (sold.get(item.name) ?? 0) + item.qty);
  const on = menu.products.filter((product) => product.active).length;
  const rows = menu.products.filter((product) => (!category || (product.category.trim() || "Boshqa") === category) && (state === "all" || product.active === (state === "on")) && product.name.toLowerCase().includes(query.trim().toLowerCase()));
  if (sort !== "new") rows.sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name, "uz") : sort === "cheap" ? cost(a) - cost(b) : cost(b) - cost(a)));
  // The editor stands beside the dishes only while one is being edited.
  const current = sheet ? menu.products.find((product) => product.id === pick) : undefined;
  const open = (id: string) => { setMore(""); setPick(id); setSheet(true); };

  const load = async (file?: File) => {
    if (!file) return;
    const ready = readTable(await file.text());
    if (!ready.length) { toast("error", "Jadval o'qilmadi. Excel'da «CSV» qilib saqlang. Ustunlar: nomi, kategoriya, narx"); return; }
    ready.forEach((row, index) => menu.save({ id: newId("p"), sku: `T-${String(menu.products.length + index + 1).padStart(3, "0")}`, stock: 10, active: true, image: BLANK, description: "", sizes: [], colors: [], ...row }));
    toast("success", `${ready.length} ta taom qo'shildi. Endi rasmlarini qo'ying`);
  };
  const actions = (product: Product) => (
    <span className="relative">
      <button type="button" aria-label={`${product.name}: amallar`} aria-expanded={more === product.id} onClick={() => { setDrop(""); setMore(more === product.id ? "" : product.id); }} className="grid h-[34px] w-[38px] place-items-center rounded-[10px] bg-[#f3f1fa] text-ink hover:bg-[#e9e5f5] max-md:bg-white max-md:shadow-sm"><MoreHorizontal className="size-5" /></button>
      {more === product.id ? (
        <span className="absolute right-0 top-[34px] z-20 block w-[190px] md:bottom-[36px] md:top-auto rounded-[12px] border border-line bg-white py-1 text-[14.5px] font-medium text-ink shadow-xl [&>*]:flex [&>*]:h-[42px] [&>*]:w-full [&>*]:items-center [&>*]:gap-2.5 [&>*]:px-3.5">
          <button type="button" onClick={() => open(product.id)}><Pencil className="size-4" /> Tahrirlash</button>
          <button type="button" onClick={() => { menu.save({ ...product, id: newId("p"), name: `${product.name} (nusxa)`, active: false }); setMore(""); toast("success", "Nusxasi nofaol holatda qo'shildi"); }}><Copy className="size-4" /> Nusxalash</button>
          <button type="button" onClick={() => { menu.save({ ...product, active: !product.active }); setMore(""); }}>{product.active ? <><EyeOff className="size-4" /> Sotuvdan olish</> : <><Eye className="size-4" /> Sotuvga qo&apos;yish</>}</button>
          <button type="button" className="text-[#c42b12]" onClick={() => { if (drop !== product.id) { setDrop(product.id); return; } menu.remove(product.id); setMore(""); toast("success", `${product.name} o'chirildi`); }}><Trash2 className="size-4" /> {drop === product.id ? "Ha, o'chirilsin" : "O'chirish"}</button>
        </span>
      ) : null}
    </span>
  );

  return (
    <Page>
      <div className={cn(inside && "max-md:hidden")}><FoodHead icon={Hamburger} title="Menyu"><AddBtn href="/kabinet/menyu/taom" label="Yangi taom qo'shish" short="Taom" /></FoodHead></div>
      {inside ? <header className="flex items-center gap-[10px] md:hidden"><button type="button" aria-label="Menyuga qaytish" onClick={() => { setCategory(""); setFull(false); setState("all"); setQuery(""); }} className="grid size-[42px] shrink-0 place-items-center"><ArrowLeft className="size-[27px]" strokeWidth={1.9} /></button><span aria-hidden className="text-[42px] leading-none">{category ? iconOf(menu.list.find((item) => item.title === category) ?? { title: category, image: "" }) : "🍽️"}</span><span className="min-w-0"><h1 className="truncate text-[29px] font-bold leading-[1.2] tracking-[-0.035em] text-ink">{category || "Barcha taomlar"}</h1><p className="text-[16px] text-[#4a4f73]">{category ? `${category} kategoriyasidagi taomlar (${menu.of(category).length} ta)` : `Menyuda ${menu.products.length} ta taom`}</p></span></header> : null}
      <div className="mt-[14px] flex flex-wrap items-center gap-2.5 max-md:gap-[8px]">
        {([["all", "Barcha taomlar", menu.products.length], ["on", "Faol", on], ["off", "Nofaol", menu.products.length - on]] as const).map(([key, label, count]) => (
          <button key={key} type="button" data-state={key} aria-pressed={state === key} onClick={() => { setState(key); if (key === "all") setCategory(""); }} className={cn("flex h-[44px] items-center gap-2.5 rounded-[13px] px-4 text-[16px] font-medium max-md:h-[40px] max-md:gap-[6px] max-md:whitespace-nowrap max-md:px-[10px] max-md:text-[15px]", state === key ? "bg-[linear-gradient(90deg,#c40909,#5c0202)] text-white" : "text-ink hover:bg-white max-md:bg-white max-md:shadow-[0_2px_10px_rgba(70,40,90,.06)]")}>
            {key === "all" ? <LayoutGrid className="size-5" /> : <span className={cn("size-3 rounded-full", key === "on" ? "bg-[#16a34a]" : "bg-[#9a9fb4]")} />}{key === "all" ? <><span className="max-md:hidden">{label}</span><span className="md:hidden">Barchasi</span></> : label}
            <span className={cn("rounded-full px-2 py-0.5 text-[13.5px]", state === key ? "bg-white/20" : "bg-[#f1f1f7]")}><span className="max-md:hidden">{count}</span><span className="md:hidden">{(category ? menu.of(category) : menu.products).filter((product) => key === "all" || product.active === (key === "on")).length}</span></span>
          </button>
        ))}
        <span className="flex-1 max-md:hidden" />
        <label title="CSV fayl. Ustunlar: nomi, kategoriya, narx" className={cn(plainButton, "h-[44px] cursor-pointer px-4 text-[15px] max-md:flex-1", !tools && "max-md:hidden")}><Download className="size-5" /> Import (Excel)<input type="file" accept=".csv,text/csv" onChange={(event) => { void load(event.target.files?.[0]); event.target.value = ""; }} className="sr-only" /></label>
        <button type="button" onClick={() => downloadTable("menyu.csv", [["Nomi", "Kategoriya", "Narx", "Chegirmadagi narx", "Holat"], ...menu.products.map((product) => [product.name, product.category, product.price, product.salePrice ?? "", product.active ? "Faol" : "Nofaol"])])} className={cn(plainButton, "h-[44px] px-4 text-[15px] max-md:flex-1", !tools && "max-md:hidden")}><Upload className="size-5" /> Eksport</button>
      </div>

      <div className="mt-[12px] flex gap-[10px] md:hidden">
        <label className={cn(box, "flex h-[48px] min-w-0 flex-1 items-center gap-2.5")}><Search className="size-[20px] shrink-0 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Taom qidirish" placeholder={category ? `${category} ichida qidirish...` : "Taom nomini qidirish..."} className="w-full min-w-0 flex-1 bg-transparent outline-none" /></label>
        <button type="button" aria-label="Saralash va fayllar" aria-expanded={tools} onClick={() => setTools(!tools)} className={cn("grid size-[48px] place-items-center rounded-[13px] border border-line", tools ? "bg-[#ffe6e4] text-[#b30c0c]" : "bg-white text-ink")}><SlidersHorizontal className="size-[22px]" /></button>
      </div>
      {tools ? <div className="mt-[10px] md:hidden"><Choice label="Tartib" value={sort} set={setSort} options={[["new", "Saralash: yangi"], ["name", "Nomi bo'yicha"], ["cheap", "Avval arzon"], ["dear", "Avval qimmat"]]} className="h-[46px]" /></div> : null}
      <div className={cn("mt-[20px] grid items-start gap-4 max-md:mt-[12px] max-md:gap-[12px] lg:grid-cols-[230px_minmax(0,1fr)]", current && "min-[93.75rem]:grid-cols-[234px_minmax(0,1fr)_420px]")}>
        <Card className={cn("min-w-0 bg-white/60 p-3 max-md:bg-transparent max-md:p-0 max-md:shadow-none xl:min-h-[756px]", inside && "max-md:hidden")}>
          <div className="flex items-center max-md:hidden justify-between px-1 pb-[14px] pt-1">
            <h2 className="text-[22px] font-bold tracking-[-0.03em] text-ink">Kategoriyalar</h2>
            <Link href="/kabinet/kategoriyalar/yangi" aria-label="Kategoriya qo'shish" className="grid size-[38px] place-items-center rounded-[11px] bg-[#f6f5fb]"><Plus className="size-5" /></Link>
          </div>
          <div className="panel-scroll flex gap-2 max-lg:overflow-x-auto max-md:grid max-md:grid-cols-4 max-md:gap-[9px] max-md:overflow-visible max-md:[&>[data-phone-hidden]]:hidden lg:flex-col">
            {[{ title: "", image: "" }, ...menu.list].map((item, index) => (
              <button key={item.title} data-phone-hidden={!item.title || (!kinds && index > 3) ? "" : undefined} type="button" data-category={item.title || "hammasi"} aria-pressed={category === item.title} onClick={() => setCategory(item.title)} className={cn("flex min-h-[62px] shrink-0 items-center gap-3 rounded-[12px] px-2.5 py-2 text-left text-[15.5px] font-medium max-md:min-h-[118px] max-md:w-auto max-md:min-w-0 max-md:flex-col max-md:justify-center max-md:gap-[4px] max-md:rounded-[14px] max-md:px-1 max-md:text-center max-md:text-[14px] max-md:font-semibold", category === item.title ? "bg-[#ffdede] font-semibold text-[#d10c0c] max-md:[&_span]:!bg-transparent" : "bg-white text-ink shadow-[0_2px_12px_rgba(70,40,90,.05)] hover:bg-[#fff6f5]")}>
                <CatMark item={item} />
                <span className="line-clamp-2 min-w-0 flex-1 leading-[1.2] max-md:flex max-md:h-[32px] max-md:w-full max-md:flex-none max-md:items-center max-md:justify-center max-md:[overflow-wrap:anywhere]"><span className="line-clamp-2">{item.title || "Barchasi"}</span></span>
                <span className="rounded-full bg-[#f3f1fa] px-2 text-[15px] text-ink max-md:bg-transparent max-md:px-0 max-md:text-[13.5px] max-md:font-medium max-md:text-muted">{item.title ? menu.of(item.title).length : menu.products.length}<span className="md:hidden"> ta</span></span>
              </button>
            ))}
            {menu.list.length > 3 ? <button type="button" aria-expanded={kinds} onClick={() => setKinds(!kinds)} className="hidden min-h-[118px] flex-col items-center justify-center gap-[6px] rounded-[14px] bg-white text-[14px] font-semibold text-ink shadow-[0_2px_12px_rgba(70,40,90,.05)] max-md:flex"><MoreHorizontal className="size-[28px]" />{kinds ? "Yopish" : "Yana"}</button> : null}
          </div>
        </Card>

        <Card className="min-w-0 p-3.5 max-md:bg-transparent max-md:p-0 max-md:shadow-none">
          <div className="flex flex-wrap gap-2.5 max-md:hidden">
            <label className={cn(box, "flex h-[40px] min-w-[150px] flex-1 items-center gap-2.5")}><Search className="size-[18px] shrink-0 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Taom nomini qidirish" placeholder="Taom nomini qidirish..." className="w-full min-w-0 flex-1 bg-transparent outline-none" /></label>
            <Choice label="Holat" value={state} set={(value) => setState(value as "all" | "on" | "off")} options={[["all", "Holat: barchasi"], ["on", "Holat: faol"], ["off", "Holat: nofaol"]]} className="h-[40px] w-[164px]" />
            <Choice label="Saralash" value={sort} set={setSort} options={[["new", "Saralash: yangi"], ["name", "Nomi bo'yicha"], ["cheap", "Avval arzon"], ["dear", "Avval qimmat"]]} className="h-[40px] w-[164px]" />
            {([[false, LayoutGrid, "Kartalar"], [true, List, "Ro'yxat"]] as const).map(([value, Icon, label]) => <button key={label} type="button" aria-label={label} aria-pressed={table === value} onClick={() => setTable(value)} className={cn("grid size-[40px] place-items-center rounded-[11px]", table === value ? "bg-[linear-gradient(180deg,#e01010,#a80606)] text-white" : "bg-[#f3f1fa] text-ink")}><Icon className="size-5" /></button>)}
          </div>
          {table ? (
            <ul className="mt-3 divide-y divide-line/60">
              {rows.map((product) => (
                <li key={product.id} data-dish={product.name} className={cn("flex items-center gap-3 rounded-[12px] px-2 py-2", current?.id === product.id && "bg-[#fff3ee]")}>
                  <button type="button" onClick={() => open(product.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                    <img src={product.image || BLANK} alt="" className="size-[64px] shrink-0 rounded-[10px] bg-white object-contain" />
                    <span className="min-w-0 flex-1"><b className="block truncate text-[15px] text-ink">{product.name}</b><span className="text-[13px] text-muted">{product.category}</span></span>
                    <b className="whitespace-nowrap text-[15px] text-[#b4230c]">{som(cost(product))}</b><span className="max-sm:hidden"><Badge product={product} /></span>
                  </button>
                  {actions(product)}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-[18px] grid gap-[14px] max-md:mt-0 max-md:gap-[9px] md:grid-cols-[repeat(auto-fill,minmax(210px,1fr))]">
              {rows.map((product) => (
                <div key={product.id} data-dish={product.name} className={cn("relative flex flex-col rounded-[14px] border-2 shadow-[0_4px_14px_rgba(70,40,90,.08)] max-md:flex-row max-md:items-center", current?.id === product.id ? "border-[#f01c1c] bg-[#fff7f6]" : "border-transparent bg-white")}>
                  <button type="button" onClick={() => open(product.id)} className="block w-full min-w-0 flex-1 text-left max-md:flex max-md:items-center">
                    <img src={product.image || BLANK} alt="" className={cn("aspect-[4/3] w-full rounded-t-[12px] bg-white object-contain max-md:h-[102px] max-md:w-[128px] max-md:shrink-0 max-md:rounded-[12px]", !product.active && "opacity-55")} />
                    <span className="block min-w-0 px-3 pt-2.5 max-md:flex-1 max-md:py-[8px] max-md:pl-[12px] max-md:pr-[8px]">
                      <b className="line-clamp-2 text-[16px] font-semibold leading-[1.25] text-ink max-md:text-[18px] max-md:tracking-[-0.02em]">{product.name}</b>
                      <span className="mt-[4px] flex flex-wrap items-center gap-x-2"><b className="whitespace-nowrap text-[17px] font-bold text-[#c70d0d] max-md:text-[18.5px]">{som(cost(product))}{product.portions?.length ? " dan" : ""}</b>{product.salePrice ? <s className="text-[13px] text-muted">{som(product.price)}</s> : null}</span>
                      <span className="mt-[5px] block md:hidden"><Badge product={product} /></span>
                    </span>
                  </button>
                  <span className="flex shrink-0 items-center gap-1.5 px-3 pb-3 pt-2 max-md:p-0 max-md:pr-[10px]">
                    <span className="mr-auto max-md:hidden"><Badge product={product} /></span>
                    <button type="button" aria-label={`${product.name}: tahrirlash`} title="Tahrirlash" onClick={() => open(product.id)} className="grid h-[34px] w-[38px] place-items-center rounded-[10px] bg-[#f3f1fa] text-ink hover:bg-[#e9e5f5] max-md:hidden"><Pencil className="size-[17px]" /></button>
                    {actions(product)}
                  </span>
                </div>
              ))}
            </div>
          )}
          {!rows.length ? (
            <div className="grid place-items-center gap-3 py-14 text-center">
              <Soup className="size-11 text-[color:var(--food)]" strokeWidth={1.5} /><b className="text-[17px] text-ink">{query ? "Bunday taom topilmadi" : "Bu yerda hali taom yo'q"}</b>
              <Link href="/kabinet/menyu/taom" className={cn(redButton, "h-[44px] px-5 text-[15px]")}><Plus className="size-5" /> Taom qo&apos;shish</Link>
            </div>
          ) : null}
        </Card>

        {current ? (
          <div className={cn("max-[93.74rem]:fixed max-[93.74rem]:inset-0 max-[93.74rem]:z-40 max-[93.74rem]:overflow-y-auto max-[93.74rem]:bg-black/45 max-[93.74rem]:p-3 max-md:z-[60] max-md:!p-0 max-md:bg-[#f7f6fc] min-[93.75rem]:sticky min-[93.75rem]:top-4 min-[93.75rem]:max-h-[calc(100vh/var(--base-ui)-110px)] min-[93.75rem]:overflow-y-auto min-[93.75rem]:rounded-[16px]")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}>
            <QuickEdit key={current.id} product={current} onClose={() => setSheet(false)} />
          </div>
        ) : null}
      </div>
    </Page>
  );
}

function QuickEdit({ product, onClose }: { product: Product; onClose: () => void }) {
  const [round, setRound] = useState(0);
  // A new key starts the form from what is saved: after "Bekor qilish" and after a change made in the card menu.
  return <QuickForm key={`${round}-${product.active}`} product={product} onClose={() => { setRound(round + 1); onClose(); }} />;
}

function QuickForm({ product, onClose }: { product: Product; onClose: () => void }) {
  const dish = useDish(product, product.category);
  const { toast } = useApp();
  const { draft, patch, photos } = dish;
  return (
    <Card className="mx-auto max-w-[480px] space-y-3.5 p-4 max-md:min-h-full max-md:max-w-none max-md:space-y-[18px] max-md:rounded-none max-md:bg-[#f7f6fc] max-md:pb-[30px] max-md:shadow-none max-md:[&_label>span:first-child]:text-[17px]">
      <div className="relative flex h-[48px] items-center justify-center md:hidden"><button type="button" aria-label="Orqaga" onClick={onClose} className="absolute left-0 grid size-[44px] place-items-center"><ArrowLeft className="size-[27px]" /></button><h2 className="text-[24px] font-bold tracking-[-0.03em] text-ink">Taom ma&apos;lumotlari</h2></div>
      <div className="flex items-center justify-between max-md:hidden"><h2 className="text-[20px] font-bold tracking-[-0.03em] text-ink">Taomni tahrirlash</h2><button type="button" aria-label="Yopish" onClick={onClose} className="grid size-[38px] place-items-center rounded-[11px] bg-[#f3f1fa] text-ink hover:bg-[#e9e5f5]"><X className="size-5" /></button></div>
      <div className="flex gap-2.5 max-md:flex-col">
        <div className="min-w-0 flex-1 max-md:flex-none">
          <img src={draft.image || BLANK} alt="" className="h-[230px] w-full rounded-[15px] border border-line bg-white object-contain max-md:h-[290px]" />
          <FilePick onFiles={(files) => void dish.load(files, true)} className="mt-2 flex h-[40px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[11px] bg-[#f3f1fa] px-3.5 text-[14.5px] font-semibold text-ink max-md:h-[46px] max-md:text-[16px]"><Camera className="size-4" /> Rasmni almashtirish</FilePick>
        </div>
        <div className="flex w-[70px] shrink-0 flex-col gap-2 max-md:w-full max-md:flex-row max-md:[&>*]:h-[84px] max-md:[&>*]:w-[112px]">
          {photos.slice(1).map((image, index) => (
            <span key={index} className="relative h-[58px] overflow-hidden rounded-[11px]"><img src={image} alt="" className="size-full bg-white object-contain" /><button type="button" aria-label="Rasmni o'chirish" onClick={() => dish.setPhotos(photos.filter((_, at) => at !== index + 1))} className="absolute right-1 top-1 grid size-6 place-items-center rounded-[7px] bg-white"><X className="size-3.5" /></button></span>
          ))}
          {photos.length < 3 ? <FilePick multiple onFiles={(files) => void dish.load(files)} className="grid h-[58px] place-items-center rounded-[11px] border border-dashed border-[#a9b0cc] bg-[#f3f4fb]"><Plus className="size-5" /><span className="sr-only">Rasm qo&apos;shish</span></FilePick> : null}
        </div>
      </div>
      <div className="flex items-center gap-3 max-md:flex-wrap max-md:gap-y-[8px]">
        <span className="flex-1 text-[17px] font-semibold text-ink md:hidden">Taom nomi<span className="text-[#e11d2e]"> *</span></span>
        <input aria-label="Taom nomi" maxLength={120} value={draft.name} onChange={(event) => patch({ name: event.target.value })} className="max-md:order-last max-md:h-[50px] max-md:w-full max-md:flex-none max-md:!rounded-[13px] max-md:border max-md:border-[#dcdfea] max-md:!bg-white max-md:px-[14px] max-md:!text-[17px] max-md:!font-medium min-w-0 flex-1 rounded-[8px] bg-transparent text-[21px] font-bold tracking-[-0.03em] text-ink outline-none focus:bg-[#fff6f2]" />
        <Toggle on={draft.active} set={(active) => patch({ active })} title="Sotuvda" />
      </div>
      <span className="!mb-[6px] block text-[17px] font-semibold text-ink md:hidden">Tavsif</span>
      <textarea aria-label="Tavsif" maxLength={200} rows={2} placeholder="Tarkibini yozing" value={draft.description} onChange={(event) => patch({ description: event.target.value })} className={cn(box, "resize-none py-2.5 text-[14.5px]")} />
      <div className="grid grid-cols-6 gap-x-2.5 gap-y-3 max-md:gap-x-[14px] max-md:gap-y-[16px] [&_input]:text-[15px] [&_select]:text-[15px]">
        <Field label="Kategoriya" must className={dish.sized ? "col-span-4" : "col-span-2 max-md:col-span-3"}><CategorySelect dish={dish} /></Field>
        {dish.sized ? null : <Field label="Narx" must className="col-span-2 max-md:col-span-3"><Money label="Narx" value={draft.price} set={(price) => patch({ price })} /></Field>}
        <Field label="Chegirma" className={cn("col-span-2", !dish.sized && "max-md:col-span-3")}><Percent dish={dish} /></Field>
        {dish.sized ? <div className="col-span-6"><Portions dish={dish} /></div> : null}
        <div className="col-span-3"><span className="mb-1.5 block text-[14.5px] font-semibold text-ink max-md:whitespace-nowrap max-md:text-[16px] max-md:tracking-[-0.03em]">Chegirmadagi narx</span><b className={cn("flex h-[46px] items-center rounded-[12px] px-3.5 text-[16px]", dish.sale ? "bg-[#ffe3e1] text-[#b30c0c]" : "bg-[#f5f4fa] font-medium text-muted max-md:bg-[#eceaf4] max-md:text-[15px]")}>{dish.sale ? som(dish.sale) : "Chegirma yo'q"}</b></div>
        <Field label="Tayyorlash vaqti" className={cn("col-span-3", !dish.sized && "max-md:col-span-6")}><Prep dish={dish} /></Field>
      </div>
      <div><h3 className="mb-2 text-[16px] font-bold text-ink">Qo&apos;shimchalar</h3><Extras dish={dish} /></div>
      <Link href={`/kabinet/menyu/taom?id=${product.id}`} className="flex min-h-[40px] items-center justify-center gap-1.5 text-[15px] font-semibold text-[#b30c0c]">Hamma sozlamalarni ochish <ArrowRight className="size-4" /></Link>
      <div className="grid grid-cols-2 gap-2.5 border-t border-line/60 pt-3.5">
        <button type="button" onClick={onClose} className={cn(plainButton, "h-[48px] text-[15px] max-md:h-[58px] max-md:!border-[#e02020] max-md:text-[18px] max-md:!text-[#c40909]")}><X className="size-5" /> Bekor qilish</button>
        <button type="button" data-save onClick={() => { if (dish.save()) { toast("success", "Taom saqlandi"); onClose(); } }} className={cn(redButton, "h-[48px] text-[15px] max-md:h-[58px] max-md:text-[18px]")}><Check className="size-5" /> Saqlash</button>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------ Yangi taom */

export function FoodDish() {
  const id = useSearchParams().get("id") ?? "";
  const { products } = useApp();
  const existing = products.find((product) => product.id === id);
  return <DishForm key={existing?.id ?? "new"} existing={existing} />;
}

function DishForm({ existing }: { existing?: Product }) {
  const { list } = useMenu();
  const { toast } = useApp();
  const router = useRouter();
  const dish = useDish(existing, list[0]?.title ?? "");
  const { draft, patch, photos } = dish;
  // Telefonda shakl uch bosqichga bo'linadi; kompyuterda hammasi bir sahifada.
  const [step, setStep] = useState(0);
  const only = (at: number) => step !== at && "max-md:hidden";
  const next = () => {
    if (step === 0 && !draft.name.trim()) { toast("error", "Taom nomini yozing"); return; }
    setStep(step + 1);
    window.scrollTo({ top: 0 });
  };
  const save = (active?: boolean) => {
    if (!dish.save(active)) return;
    toast("success", active === false ? "Qoralama saqlandi: saytda ko'rinmaydi" : existing ? "Taom saqlandi" : "Taom menyuga qo'shildi");
    router.push("/kabinet/menyu");
  };
  return (
    <Page>
      <BackHead href="/kabinet/menyu" title={existing ? "Taomni tahrirlash" : "Yangi taom qo'shish"} />
      <Stepper steps={["Asosiy ma'lumotlar", "Narx va qo'shimchalar", "Sotuv sozlamalari"]} at={step} go={setStep} />
      <div className="mt-5 grid items-start gap-4 max-md:mt-[12px] max-md:gap-[10px] lg:grid-cols-2 min-[87.5rem]:grid-cols-[1.4fr_1fr_1fr]">
        <div className={cn("min-w-0 space-y-4 max-md:flex max-md:flex-col max-md:gap-[10px] max-md:space-y-0", only(0))}>
          <Card>
            <span className="max-md:hidden"><Title icon={ShoppingBag} text="Asosiy ma'lumotlar" /></span>
            <div className="mt-4 grid grid-cols-[1.4fr_1fr] gap-4 md:grid-cols-[1.5fr_1fr]">
              <Field label="Taom nomi" must><input name="taom" maxLength={120} placeholder="Masalan: Klassik burger" value={draft.name} onChange={(event) => patch({ name: event.target.value })} className={cn(box, "h-[46px]")} /></Field>
              <Field label="Kategoriya" must><CategorySelect dish={dish} /></Field>
            </div>
            <Field label="Tavsif" className="mt-4"><span className="relative block"><textarea maxLength={200} placeholder="Tarkibini yozing: go'sht, pishloq, sous..." value={draft.description} onChange={(event) => patch({ description: event.target.value })} className={cn(box, "block h-[140px] resize-none py-3 pb-8")} /><span className="absolute bottom-2.5 right-3.5 text-[13px] text-muted">{draft.description.length} / 200</span></span></Field>
          </Card>
          <Card className="max-md:order-first">
            <Title icon={ImageIcon} text={"Rasmlar"} />
            <div className="mt-4 grid grid-cols-3 gap-3 max-md:[&>*]:!h-[130px]">
              {photos.map((image, index) => (
                <div key={index} className="relative h-[180px] overflow-hidden rounded-[15px] bg-[#f6efe9]">
                  <img src={image} alt="" className="size-full bg-white object-contain" />
                  <button type="button" aria-label="Rasmni o'chirish" onClick={() => dish.setPhotos(photos.filter((_, at) => at !== index))} className="absolute right-2 top-2 grid size-8 place-items-center rounded-[9px] bg-white"><Trash2 className="size-4" /></button>
                  {index ? <button type="button" onClick={() => dish.setPhotos([image, ...photos.filter((_, at) => at !== index)])} className="absolute bottom-2 left-2 rounded-full bg-white px-3 py-1 text-[13px] font-semibold">Asosiy qilish</button> : <span className="absolute bottom-2 left-2 rounded-full bg-white px-3 py-1 text-[13px] font-semibold">Asosiy rasm</span>}
                </div>
              ))}
              {photos.length < 3 ? <FilePick multiple onFiles={(files) => void dish.load(files)} className={cn("flex h-[180px] flex-col items-center justify-center rounded-[15px] border border-dashed border-[#a9b0cc] bg-[#f7f7fc] text-center text-[14px] text-muted", !photos.length && "max-md:col-span-3 max-md:!h-[170px]")}><span className="mb-2 grid size-11 place-items-center rounded-[11px] bg-white text-[color:var(--food)]"><Plus className="size-6" /></span><b className="text-ink">Rasm qo&apos;shish</b>JPG, PNG, WebP</FilePick> : null}
            </div>
          </Card>
        </div>
        <Card className={cn("min-w-0 space-y-4", only(1))}>
          <Title icon={CircleDollarSign} text="Narx va o'lchamlar" />
          <div className="grid grid-cols-2 gap-2">{([[false, "Oddiy narx"], [true, "O'lchamlar"]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={dish.sized === value} onClick={() => dish.setSized(value)} className={cn("h-[44px] rounded-[12px] border text-[15px] font-semibold", dish.sized === value ? "border-[color:var(--food)] text-[color:var(--food)]" : "border-transparent bg-[#f4f4fa] text-ink")}>{label}</button>)}</div>
          {dish.sized ? <Portions dish={dish} /> : <Field label="Asosiy narx" must><Money label="Asosiy narx" value={draft.price} set={(price) => patch({ price })} /></Field>}
          <div className="grid grid-cols-2 items-end gap-3">
            <Field label="Chegirma"><Percent dish={dish} /></Field>
            {dish.sale ? <p className="rounded-[12px] bg-[#ffe9e3] px-3 py-1.5 text-[13px] text-[#8d1c0a]">Chegirmadagi narx<b className="block text-[18px]">{som(dish.sale)}</b></p> : null}
          </div>
          <div className="border-t border-line/60 pt-4"><Title icon={Clock} text="Tayyorlash vaqti" /><div className="mt-3"><Prep dish={dish} /></div></div>
          <div className="border-t border-line/60 pt-4"><Title icon={Plus} text="Qo'shimchalar" sub="Mijoz taomni savatga qo'shishda tanlaydi" /><div className="mt-3"><Extras dish={dish} /></div></div>
        </Card>
        <div className={cn("min-w-0 space-y-4 lg:max-[87.49rem]:col-span-2 lg:max-[87.49rem]:grid lg:max-[87.49rem]:grid-cols-2 lg:max-[87.49rem]:gap-4 lg:max-[87.49rem]:space-y-0", only(2))}>
          <Card className="max-md:hidden">
            <Title icon={Monitor} text="Saytdagi ko'rinishi" />
            <div className="mt-4">
              {draft.image ? <img src={draft.image || BLANK} alt="" className="h-[210px] w-full rounded-[15px] border border-line bg-white object-contain" /> : <div className="grid h-[210px] place-items-center rounded-[15px] bg-[#f6efe9] text-[14.5px] text-muted">Rasm shu yerda chiqadi</div>}
              <h3 className="mt-3 text-[20px] font-bold text-ink">{draft.name || "Taom nomi"}</h3><p className="line-clamp-2 text-[14.5px] text-muted">{draft.description || "Tavsif"}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5"><b className="text-[21px] text-[#b4230c]">{som(dish.sale || dish.price)}</b>{dish.sale ? <><s className="text-[14.5px] text-muted">{som(dish.price)}</s><span className="rounded-[8px] bg-[#ffe9e3] px-2 py-0.5 text-[14px] font-semibold text-[#b4230c]">−{dish.off}%</span></> : null}</div>
              <div aria-hidden className={cn(redButton, "mt-3 h-[46px] text-[15.5px]")}><ShoppingCart className="size-5" /> Savatga qo&apos;shish</div>
            </div>
          </Card>
          <Card className="space-y-3.5">
            <Title icon={Settings} text="Sotuv sozlamalari" />
            <Toggle on={draft.active} set={(active) => patch({ active })} title="Sotuvda ko'rsatish" />
            <Toggle on={Boolean(draft.featured)} set={(featured) => patch({ featured })} title="Tavsiya etilgan taom" text="Saytda birinchi bo'lib turadi" />
            <Toggle on={Boolean(draft.promo)} set={(promo) => patch({ promo })} title="Aksiya sifatida belgilash" text="Rasmida «Aksiya» belgisi chiqadi" />
            <Toggle on={Boolean(draft.gift)} set={(gift) => patch({ gift: gift || undefined })} title="2+1 aksiya" text="2 ta olsa, 3-chisi sovg'a. Savatda o'zi hisoblanadi" />
          </Card>
        </div>
      </div>
      {step < 2 ? <button type="button" onClick={next} className={cn(redButton, "mt-4 h-[54px] w-full text-[18px] md:hidden")}>Keyingi bosqich <ArrowRight className="size-5" /></button> : null}
      <div className={cn("mt-4 grid gap-3 max-md:[&>button]:h-[52px] md:grid-cols-2", step < 2 && "max-md:hidden")}>
        <button type="button" onClick={() => save(false)} className={cn(plainButton, "!bg-[#f5f4fb] h-[58px] text-[17px]")}><FileText className="size-5" /> Qoralama saqlash</button>
        <button type="button" data-save onClick={() => save()} className={cn(redButton, "h-[58px] text-[17px]")}><Check className="size-5" /> {existing ? "Saqlash" : "Taomni qo'shish"}</button>
      </div>
    </Page>
  );
}
