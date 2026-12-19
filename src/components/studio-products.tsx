"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Bold,
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  ChevronUp,
  CloudUpload,
  Copy,
  Eye,
  Folder,
  GripVertical,
  Heart,
  Image as ImageIcon,
  Italic,
  Layers,
  Link2,
  List,
  ListOrdered,
  MoreHorizontal,
  Move,
  Palette,
  Pencil,
  Plus,
  Ruler,
  Search,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Underline,
  Watch,
  type LucideIcon,
  Mic,
} from "lucide-react";
import { ClassicFrame, field, Panel, PrimaryLink } from "./studio-canvas";
import { Label, Tick } from "./studio-pages";
import { Switch } from "./ui";
import { shrinkImage } from "@/lib/image";
import { useApp } from "@/lib/data/store";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useWords } from "@/lib/own";
import type { Product, ProductGroup } from "@/lib/data/types";

type IconProps = { className?: string; strokeWidth?: number };

function line(path: string) {
  return function LineIcon({ className, strokeWidth = 1.7 }: IconProps) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d={path} />
      </svg>
    );
  };
}
const Dress = line("M9 3v3L7.500 9l1.800 2.500L5 21h14l-4.300-9.500L16.500 9 15 6V3M9 6c1 1.500 5 1.500 6 0M9.300 11.500h5.400");
const Shoe = line("M2.500 17.500v-3.200c2 .5 4 0 5.500-1.800L13 6l2.200 1.300-.6 2.200 5.200 1.600c1.500.6 2 2 1.700 3.400l-.3 1.500-5.200 1.500zM2.500 20.500h12.800l6.200-1.700M10.800 9.800l1.800 1.200M9 12.200l1.800 1.200");
const Cap = line("M4 16v-2.500a7.500 7.500 0 0 1 15 0V16M4 16c4-2 9-2 13 0l4.500 1.800c.6.3.4 1.200-.3 1.200H14c-3-1.700-7-2-10-1zM11.500 6V4.800");

const groups: { id: ProductGroup; label: string; icon: React.ComponentType<IconProps>; tone: string }[] = [
  { id: "erkak", label: "Erkaklar kiyimi", icon: Shirt, tone: "bg-[#eaf2ff] text-[#1f5fe0]" },
  { id: "ayol", label: "Ayollar kiyimi", icon: Dress, tone: "bg-[#fdeafa] text-[#b01fa0]" },
  { id: "poyabzal", label: "Poyabzallar", icon: Shoe, tone: "bg-[#f0eafe] text-[#6a2fd0]" },
  { id: "aksessuar", label: "Aksessuarlar", icon: Watch, tone: "bg-[#fff4e8] text-[#6b3d10]" },
  { id: "sumka", label: "Sumkalar", icon: ShoppingBag, tone: "bg-[#efeafe] text-[#4b34c0]" },
  { id: "bosh", label: "Bosh kiyimlar", icon: Cap, tone: "bg-[#eef2ff] text-[#3550c0]" },
];
type Group = { id: string; label: string; icon: React.ComponentType<IconProps>; tone: string };
/** The sample shop has fixed clothing groups; a real site uses the categories of its own goods. */
function useGroups() {
  const { own, products } = useApp();
  return useMemo(() => {
    if (!own) return { own, groups: groups as Group[], groupOf: (product: Pick<Product, "group" | "category">): string => product.group ?? "erkak" };
    const names = [...new Set(products.map((product) => product.category.trim() || "Boshqa"))];
    return { own, groups: names.map((name, index): Group => ({ id: name, label: name, icon: Folder, tone: groups[index % groups.length].tone })), groupOf: (product: Pick<Product, "group" | "category">): string => product.category.trim() || "Boshqa" };
  }, [own, products]);
}
const PER_PAGE = 8;

type SortKey = "name" | "group" | "price" | "stock" | "active";
const columns: [SortKey, string, string][] = [
  ["name", "Mahsulot", "w-[238px]"],
  ["group", "Kategoriya", "w-[147px]"],
  ["price", "Narx", "w-[116px]"],
  ["stock", "Ombor", "w-[88px]"],
  ["active", "Holat", "w-[130px]"],
];

/* ------------------------------------------------------------------ 17 */

export function ProductsScreen() {
  const { products, toggleProduct, removeProduct, upsertProduct, newId, toast } = useApp();
  const words = useWords();
  const item = words.item.toLowerCase();
  const { own, groups, groupOf } = useGroups();
  const [group, setGroup] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; up: boolean } | null>(null);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>(own ? [] : ["m2", "m3"]);
  const filtered = useMemo(() => {
    const list = products
      .filter((product) => (group === "all" || groupOf(product) === group) && `${product.name} ${product.sku}`.toLowerCase().includes(query.trim().toLowerCase()))
      .sort((a, b) => Number(b.sku.startsWith("MU-")) - Number(a.sku.startsWith("MU-")));
    if (!sort) return list;
    const value = (product: Product) => (sort.key === "group" ? groupOf(product) : sort.key === "active" ? Number(product.active) : product[sort.key]);
    return list.sort((a, b) => {
      const x = value(a);
      const y = value(b);
      return (typeof x === "string" ? x.localeCompare(String(y), "uz") : x - Number(y)) * (sort.up ? 1 : -1);
    });
  }, [products, group, query, sort, groupOf]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const now = Math.min(page, pages);
  const rows = filtered.slice((now - 1) * PER_PAGE, now * PER_PAGE);
  const picked = selected.filter((id) => products.some((product) => product.id === id));
  const all = rows.length > 0 && rows.every((product) => picked.includes(product.id));
  const tabs = [
    { id: "all", label: "Barchasi", icon: Layers as React.ComponentType<IconProps>, count: products.length },
    ...groups.map((item) => ({ id: item.id, label: item.label, icon: item.icon, count: products.filter((product) => groupOf(product) === item.id).length })),
  ];
  const choose = (next: string) => {
    setGroup(next);
    setPage(1);
  };
  const pickAll = () => {
    const ids = rows.map((row) => row.id);
    setSelected(all ? picked.filter((id) => !ids.includes(id)) : [...new Set([...picked, ...ids])]);
  };
  const bulk = (label: string, change: (product: Product) => Product) => {
    products.filter((product) => picked.includes(product.id)).forEach((product) => upsertProduct(change(product)));
    toast("success", label);
  };
  const askNumber = (text: string) => {
    const answer = window.prompt(text);
    const value = Number(String(answer ?? "").replace(/\s/g, ""));
    return answer && Number.isFinite(value) && value >= 0 ? value : null;
  };
  const changePrice = () => {
    const price = askNumber("Yangi narx (so'm)");
    if (price !== null) bulk("Narx yangilandi", (product) => ({ ...product, price, salePrice: undefined }));
  };
  const changeGroup = () => {
    if (own) {
      const name = window.prompt("Yangi kategoriya nomi", groups[0]?.label ?? "")?.trim();
      if (name) bulk("Kategoriya yangilandi", (product) => ({ ...product, category: name, group: undefined }));
      return;
    }
    const answer = window.prompt(`Kategoriya raqami: ${groups.map((item, index) => `${index + 1} – ${item.label}`).join(", ")}`);
    const next = groups[Number(answer) - 1];
    if (next) bulk("Kategoriya yangilandi", (product) => ({ ...product, group: next.id as ProductGroup }));
  };
  const changeStock = () => {
    const stock = askNumber("Ombordagi soni (dona)");
    if (stock !== null) bulk("Ombor yangilandi", (product) => ({ ...product, stock, active: stock > 0 }));
  };
  /** A table saved from Excel as CSV: name; category; price. */
  const importTable = async (file?: File) => {
    if (!file) return;
    const rows = (await file.text()).replace(/^\uFEFF/, "").split(/\r?\n/).map((line) => line.split(/[;\t]|,(?=\S)/).map((cell) => cell.trim().replace(/^"|"$/g, "")));
    const ready = rows.flatMap(([name, category, price]) => {
      const cost = Number(String(price ?? "").replace(/[^\d]/g, ""));
      return name && cost ? [{ name, category: category || "Boshqa", price: cost }] : [];
    });
    if (!ready.length) { toast("error", "Jadval o'qilmadi. Excel'da «CSV» qilib saqlang. Ustunlar: nomi, kategoriya, narx"); return; }
    ready.slice(0, 300).forEach((row, index) => upsertProduct({ id: newId("p"), sku: `M-${String(products.length + index + 1).padStart(3, "0")}`, stock: 10, active: true, image: "/design/st/blank.svg", description: "", sizes: [], colors: [], ...row }));
    toast("success", `${Math.min(300, ready.length)} ta ${item} qo'shildi. Endi rasmlarini qo'ying`);
  };
  const bulkActions: [string, LucideIcon, () => void][] = [
    ["Narxni o'zgartirish", Tag, changePrice],
    ["Kategoriyani o'zgartirish", Folder, changeGroup],
    ...(words.stock ? [["Omborni yangilash", Box, changeStock] as [string, LucideIcon, () => void]] : []),
  ];

  return (
    <ClassicFrame onSave={() => toast("success", `${words.goods} saqlandi`)}>
      <div className="flex h-full flex-col gap-[6px] overflow-auto p-3 lg:overflow-hidden lg:p-[8px_6px_30px_7px]">
        <div className="flex flex-col gap-[3px] lg:min-h-0 lg:flex-1 lg:flex-row">
          <Panel className="shrink-0 p-[7px] lg:w-[167px]">
            <div className="px-[7px] pb-[13px] pt-[7px] text-[14.5px] font-semibold tracking-[-0.04em] text-ink">Kategoriyalar</div>
            <div className="grid grid-cols-2 gap-[5px] lg:grid-cols-1">
              {tabs.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.id} type="button" onClick={() => choose(item.id)} className={cn("flex h-[36px] items-center gap-[10px] rounded-[8px] px-[8px] text-left text-[13px] font-medium tracking-[-0.045em]", group === item.id ? "bg-[#dfeaff] text-primary" : "text-ink hover:bg-slate-50")}>
                    <Icon className="size-[18px] shrink-0" strokeWidth={1.6} /> <span className="flex-1 truncate">{item.label}</span> <span>{item.count}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={() => toast("info", `Yangi kategoriyani ${item} formasida yozasiz`)} className="mt-[17px] flex h-[34px] w-full items-center justify-center gap-[7px] whitespace-nowrap rounded-[8px] border border-line text-[12.5px] font-medium tracking-[-0.035em] text-primary"><Plus className="size-4" /> Kategoriya qo&apos;shish</button>
          </Panel>

          <Panel className="panel-scroll min-w-0 flex-1 overflow-auto">
            <div className="flex flex-wrap items-center gap-[11px] px-[14px] pt-[14px] xl:flex-nowrap">
              <Box className="size-[27px] shrink-0 text-primary" strokeWidth={1.6} />
              <div className="mr-auto whitespace-nowrap tracking-[-0.045em]">
                <div className="text-[22px] leading-none text-ink"><b>{words.goods}</b> <span className="font-medium">({products.length})</span></div>
                <div className="mt-[5px] text-[12.5px] leading-none text-body">{own ? `Saytingizdagi barcha ${words.goods.toLowerCase()}.` : "Do'koningizdagi barcha mahsulotlarni boshqaring."}</div>
              </div>
              <label className="flex h-[35px] w-full items-center gap-[11px] rounded-[9px] border border-[#cfd9ea] px-[13px] sm:w-[240px]">
                <Search className="size-4 shrink-0 text-body" />
                <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={`${words.item} nomi bo'yicha qidirish...`} className="w-full min-w-0 bg-transparent text-[12.5px] tracking-[-0.035em] text-ink outline-none placeholder:text-muted" />
              </label>
              {own ? <label title="Ustunlar: nomi, kategoriya, narx" className="flex h-[36px] cursor-pointer items-center gap-[9px] whitespace-nowrap rounded-[9px] border border-primary/60 px-[15px] text-[12.5px] font-medium tracking-[-0.035em] text-ink"><span className="grid size-[17px] place-items-center rounded-[3px] border-[1.5px] border-primary text-[10px] font-bold text-primary">X</span> Excel (CSV) yuklash<input type="file" accept=".csv,.txt" hidden onChange={(event) => { void importTable(event.target.files?.[0]); event.target.value = ""; }} /></label> : <button type="button" onClick={() => toast("info", "Excel namunasi: Nomi, SKU, Kategoriya, Narx, Ombor")} className="flex h-[36px] items-center gap-[9px] whitespace-nowrap rounded-[9px] border border-primary/60 px-[15px] text-[12.5px] font-medium tracking-[-0.035em] text-ink">
                <span className="grid size-[17px] place-items-center rounded-[3px] border-[1.5px] border-primary text-[10px] font-bold text-primary">X</span> Excel&apos;dan yuklash
              </button>}
              <PrimaryLink href="/studio/mahsulot" className="h-[36px] px-[16px] text-[13px]"><Plus className="size-[17px]" /> {words.item} qo&apos;shish</PrimaryLink>
            </div>
            <div className="panel-scroll flex gap-[8px] overflow-x-auto px-[14px] pb-[23px] pt-[24px]">
              {tabs.map((item) => (
                <button key={item.id} type="button" onClick={() => choose(item.id)} className={cn("h-[34px] shrink-0 rounded-[8px] border px-[14px] text-[12.5px] font-medium tracking-[-0.035em]", group === item.id ? "border-transparent bg-[#d7e6ff] text-primary" : "border-line bg-white text-ink")}>{item.label} ({item.count})</button>
              ))}
            </div>
            <div className="panel-scroll overflow-x-auto px-[7px]">
              <table className="w-full min-w-[845px] border-collapse text-[13px] tracking-[-0.035em] text-ink">
                <thead>
                  <tr className="bg-[#f5f8fe] text-left text-[12.5px] [&>th]:h-[39px] [&>th]:font-semibold">
                    <th className="w-[50px] rounded-l-[9px] pl-[12px]"><Tick label="Hammasini tanlash" on={all} onChange={pickAll} /></th>
                    {columns.filter(([key]) => key !== "stock" || words.stock).map(([key, label, width]) => (
                      
                      <th key={key} className={width}>
                        <button type="button" onClick={() => setSort((old) => ({ key, up: old?.key === key ? !old.up : true }))} className="inline-flex items-center gap-[8px] font-semibold">{key === "name" ? words.item : label} <ChevronsUpDown className={cn("size-[13px]", sort?.key === key && "text-primary")} /></button>
                      </th>
                    ))}
                    <th className="rounded-r-[9px]">Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((product) => {
                    const kind = groups.find((item) => item.id === groupOf(product)) ?? groups[0];
                    const Icon = kind.icon;
                    return (
                      <tr key={product.id} className="border-b border-line/70 [&>td]:h-[53.5px]">
                        <td className="pl-[12px]"><Tick label={product.name} on={picked.includes(product.id)} onChange={() => setSelected(picked.includes(product.id) ? picked.filter((id) => id !== product.id) : [...picked, product.id])} /></td>
                        <td>
                          <div className="flex items-center gap-[12px]">
                            <img src={product.image} alt="" className="size-[46px] rounded-[7px] object-cover" />
                            <div className="min-w-0">
                              <div className="max-w-[172px] truncate text-[13px] font-medium" title={product.name}>{product.name}</div>
                              <div className="max-w-[172px] truncate text-[10.5px] text-muted">{own && !words.stock ? product.description : `SKU: ${product.sku}`}</div>
                            </div>
                          </div>
                        </td>
                        <td><span className={cn("inline-flex h-[27px] items-center gap-[9px] whitespace-nowrap rounded-[6px] px-[10px] text-[12px] font-medium", kind.tone)}><Icon className="size-[17px]" strokeWidth={1.6} /> {kind.label}</span></td>
                        <td className="whitespace-nowrap">{product.price ? som(product.salePrice || product.price) : "Narxini so'rang"}</td>
                        {words.stock ? <td className={cn("whitespace-nowrap", product.stock === 0 && "text-[#e11d2e]")}>{product.stock} dona</td> : null}
                        <td>
                          <div className="flex items-center">
                            <span className="origin-left scale-[.84]"><Switch checked={product.active} onChange={() => toggleProduct(product.id)} /></span>
                            <span className={cn("rounded-[6px] px-[9px] py-[4px] text-[12px] font-medium", words.stock && product.stock === 0 ? "bg-[#fde3e5] text-[#c8102e]" : product.active ? "bg-[#def6e6] text-[#067a3c]" : "bg-slate-100 text-muted")}>{words.stock && product.stock === 0 ? "Tugagan" : product.active ? (words.service ? "Saytda" : "Sotuvda") : "Yashirin"}</span>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-[14px] pl-[5px] text-ink/90">
                            <Link href={`/studio/mahsulot?id=${product.id}`} aria-label="Tahrirlash" className="hover:text-primary"><Pencil className="size-[17px]" strokeWidth={1.7} /></Link>
                            <button type="button" aria-label="Nusxalash" className="hover:text-primary" onClick={() => { upsertProduct({ ...product, id: newId("p"), name: `${product.name} (nusxa)`, sku: `${product.sku}-N` }); toast("success", "Nusxalandi"); }}><Copy className="size-[17px]" strokeWidth={1.7} /></button>
                            <button type="button" aria-label="O'chirish" className="hover:text-danger" onClick={() => { removeProduct(product.id); toast("success", `${words.item} o'chirildi`); }}><Trash2 className="size-[17px]" strokeWidth={1.7} /></button>
                            <Link href={`/studio/mahsulot?id=${product.id}`} aria-label="Batafsil"><MoreHorizontal className="size-[17px]" strokeWidth={2.6} /></Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {!rows.length ? <div className="py-14 text-center text-[14px] text-muted">Bu filtr bo&apos;yicha {item} yo&apos;q.</div> : null}
            </div>
          </Panel>
        </div>

        <Panel className="flex shrink-0 flex-wrap items-center gap-[11px] px-[17px] py-3 lg:h-[66px] lg:py-0">
          <div className="mr-[18px] flex items-center gap-[10px] whitespace-nowrap text-[13px] tracking-[-0.035em] text-ink"><Tick label="Tanlovni bekor qilish" on={picked.length > 0} onChange={() => setSelected([])} /> {picked.length} ta {item} tanlandi</div>
          {bulkActions.map(([label, Icon, run]) => (
            <button key={label} type="button" disabled={!picked.length} onClick={run} className="flex h-[36px] items-center gap-[10px] whitespace-nowrap rounded-[8px] border border-line px-[14px] text-[12.5px] font-medium tracking-[-0.035em] text-ink disabled:opacity-50"><Icon className="size-[18px]" strokeWidth={1.6} /> {label}</button>
          ))}
          <button type="button" disabled={!picked.length} onClick={() => { picked.forEach(removeProduct); setSelected([]); toast("success", "Tanlanganlar o'chirildi"); }} className="flex h-[36px] items-center gap-[10px] rounded-[8px] border border-[#f4a9b0] bg-[#fff1f2] px-[21px] text-[12.5px] font-medium tracking-[-0.035em] text-[#d3122b] disabled:opacity-50"><Trash2 className="size-[17px]" strokeWidth={1.7} /> O&apos;chirish</button>
          <div className="ml-auto flex items-center gap-[3px] text-[13px] text-ink">
            <button type="button" aria-label="Oldingi" onClick={() => setPage(Math.max(1, now - 1))} className="grid size-[29px] place-items-center rounded-[7px] border border-line"><ChevronLeft className="size-4" /></button>
            {Array.from({ length: pages }, (_, index) => index + 1).map((item) => <button key={item} type="button" onClick={() => setPage(item)} className={cn("grid size-[29px] place-items-center rounded-[7px] font-medium", now === item && "bg-primary text-white")}>{item}</button>)}
            <button type="button" aria-label="Keyingi" onClick={() => setPage(Math.min(pages, now + 1))} className="grid size-[29px] place-items-center rounded-[7px] border border-line"><ChevronRight className="size-4" /></button>
          </div>
        </Panel>
      </div>
    </ClassicFrame>
  );
}

/* ------------------------------------------------------------------ 18 */

type Variant = { size: string; color: string; stock: number };
const dots: Record<string, string> = { Qora: "#1b1d22", Oq: "#ffffff", Bej: "#d9c3a4", Bordo: "#7a1f3d", "To'q ko'k": "#1b2a4f", Havorang: "#a9c8ee" };
const HOODIE = "/design/prod/hoodie-big.jpg";

const sample: Omit<Product, "id"> = {
  name: "Erkaklar kurtkasi (Premium)",
  sku: "MU-NEW",
  category: "Erkaklar kiyimi",
  group: "erkak",
  price: 350000,
  salePrice: 299000,
  stock: 96,
  active: true,
  image: HOODIE,
  description: "Zamonaviy dizayndagi erkaklar kurtkasi. Kundalik\nva sport uslubi uchun ideal. Sifatli mato, qulay va bardoshli.",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Qora", "Oq"],
};
const empty: Omit<Product, "id"> = { name: "", sku: "", category: "", price: 0, stock: 10, active: true, image: "", description: "", sizes: [], colors: [] };
const sampleStock = [12, 10, 18, 16, 14, 11, 8, 7];

function startVariants(product: Omit<Product, "id">, stocks?: number[]): Variant[] {
  const list = product.sizes.flatMap((size) => (product.colors.length ? product.colors : [""]).map((color) => ({ size, color })));
  return list.map((item, index) => ({ ...item, stock: stocks?.[index] ?? Math.floor(product.stock / list.length) + (index < product.stock % list.length ? 1 : 0) }));
}

export function ProductForm() {
  const id = useSearchParams().get("id");
  const { products } = useApp();
  const existing = id ? products.find((product) => product.id === id) : undefined;
  return <ProductEditor key={existing?.id ?? "new"} existing={existing} />;
}

const digits = (text: string) => Number(text.replace(/\D/g, "")) || 0;
const spaced = (value: number | undefined) => (value ? String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : "");

function ProductEditor({ existing }: { existing?: Product }) {
  const { upsertProduct, newId, toast, products, sections } = useApp();
  const words = useWords();
  const item = words.item.toLowerCase();
  const [first, second] = words.variants;
  const action = String(sections.find((section) => section.type === "products")?.data.action || "Savatga");
  const { own, groups, groupOf } = useGroups();
  const start = own ? { ...empty, category: products[0]?.category ?? "" } : sample;
  const router = useRouter();
  const [draft, setDraft] = useState<Omit<Product, "id">>(existing ?? start);
  const [images, setImages] = useState<string[]>(existing ? [existing.image] : own ? [] : [1, 2, 3, 4].map((index) => `/design/prod/h${index}.jpg`));
  const [main, setMain] = useState(0);
  const [variants, setVariants] = useState<Variant[]>(() => (existing ? startVariants(existing) : own ? [] : startVariants(sample, sampleStock)));
  const [checked, setChecked] = useState<number[]>([]);
  const patch = (next: Partial<Product>) => setDraft((old) => ({ ...old, ...next }));
  const setStock = (index: number, change: (stock: number) => number) => setVariants((old) => old.map((row, at) => (at === index ? { ...row, stock: Math.max(0, change(row.stock)) } : row)));
  const off = draft.salePrice && draft.salePrice < draft.price ? Math.round((1 - draft.salePrice / draft.price) * 100) : 0;
  const shown = images[main] ?? images[0] ?? (own ? "" : draft.image);
  const big = shown === "/design/prod/h1.jpg" ? HOODIE : shown;
  const group = groups.find((item) => item.id === groupOf(draft)) ?? groups[0];
  const GroupIcon = group?.icon ?? Folder;

  const load = async (files: FileList | null) => {
    const list = [...(files ?? [])].filter((file) => file.type.startsWith("image/"));
    const ready = (await Promise.all(list.map((file) => shrinkImage(file).catch(() => "")))).filter(Boolean);
    if (ready.length < list.length) toast("error", "Ba'zi rasmlar ochilmadi");
    if (ready.length) setImages((old) => [...old, ...ready].slice(0, 8));
  };
  const drop = (event: React.DragEvent, to: number) => {
    event.preventDefault();
    const from = Number(event.dataTransfer.getData("text/plain"));
    if (Number.isNaN(from)) return;
    setImages((old) => {
      const next = [...old];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };
  const save = () => {
    if (!draft.name.trim() || (!draft.price && !words.service)) {
      toast("error", words.service ? "Nomini kiriting" : "Nomi va narxini kiriting");
      return;
    }
    if (own && !big) {
      toast("error", "Kamida 1 ta rasm yuklang");
      return;
    }
    upsertProduct({
      ...draft,
      category: draft.category.trim() || "Boshqa",
      sku: draft.sku || `M-${String(products.length + 1).padStart(3, "0")}`,
      id: existing?.id ?? newId("p"),
      image: big,
      stock: variants.length ? variants.reduce((sum, item) => sum + item.stock, 0) : draft.stock,
      sizes: variants.length ? [...new Set(variants.map((row) => row.size.trim()).filter(Boolean))] : draft.sizes,
      colors: variants.length ? [...new Set(variants.map((row) => row.color.trim()).filter(Boolean))] : draft.colors,
    });
    toast("success", `${words.item} saqlandi`);
    router.push("/studio/mahsulotlar");
  };

  return (
    <ClassicFrame onSave={save}>
      <div className="panel-scroll h-full overflow-auto px-3 pb-[10px] pt-[10px] lg:pl-[12px] lg:pr-[5px]">
        <div className="mb-[14px] flex items-center gap-[17px] pl-[10px]">
          <Link href="/studio/mahsulotlar" aria-label="Orqaga" className="grid size-[39px] place-items-center rounded-[10px] bg-white text-ink shadow-[0_3px_12px_rgba(20,50,120,.08)]"><ArrowLeft className="size-[18px]" /></Link>
          <div className="tracking-[-0.045em]">
            <h1 className="text-[20.5px] font-bold leading-tight text-ink">{existing ? `${words.item}ni tahrirlash` : `Yangi ${item} qo'shish`}</h1>
            <p className="text-[14px] text-body">{existing ? `${words.item} ma'lumotlarini yangilang.` : own ? `Saytingizga yangi ${item} qo'shing.` : "Do'koningizga yangi mahsulot qo'shing."}</p>
          </div>
          {existing ? null : <Link href="/ovoz/mahsulot" className="ml-auto mr-[10px] inline-flex h-[38px] items-center gap-[9px] whitespace-nowrap rounded-[10px] border border-[#bcd0f3] bg-white px-[16px] text-[13.5px] font-medium tracking-[-0.03em] text-primary hover:bg-[#f3f7ff]"><Mic className="size-[18px]" /> Ovoz bilan qo&apos;shish</Link>}
        </div>
        <div className="grid items-start gap-[9px] lg:grid-cols-[356px_minmax(0,1fr)_256px]">
          <Panel className="px-[13px] pb-[17px] pt-[10px] lg:min-h-[678px]">
            <div className="text-[15px] font-bold tracking-[-0.04em] text-ink">{words.item} rasmlari</div>
            <div className="text-[11px] tracking-[-0.03em] text-body">Kamida 1 ta rasm yuklang. Tavsiya: 1000 × 1000 px, JPG/PNG.</div>
            <label onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); load(event.dataTransfer.files); }} className="mt-[11px] flex h-[164px] cursor-pointer flex-col items-center justify-center rounded-[10px] border border-dashed border-[#9db7e8] bg-[#f6f9ff] tracking-[-0.035em]">
              <CloudUpload className="size-[39px] text-primary" strokeWidth={1.5} />
              <span className="mt-[3px] text-[14.5px] font-semibold text-ink">Rasmlarni bu yerga tashlang</span>
              <span className="text-[12.5px] text-body">yoki</span>
              <span className="mt-[6px] flex h-[34px] items-center gap-[8px] rounded-[8px] border border-line bg-white px-[23px] text-[13px] font-medium text-ink"><ImageIcon className="size-[18px] text-primary" /> Rasm tanlash</span>
              <input type="file" accept="image/*" multiple hidden onChange={(event) => load(event.target.files)} />
            </label>
            <div className="mt-[12px] grid grid-cols-4 gap-[5px]">
              {images.map((image, index) => (
                <div key={image} draggable onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))} onDragOver={(event) => event.preventDefault()} onDrop={(event) => drop(event, index)} className={cn("relative h-[87px] overflow-hidden rounded-[8px] border-[1.5px]", main === index ? "border-primary" : "border-transparent")}>
                  <button type="button" onClick={() => setMain(index)} aria-label={`${index + 1}-rasm`} className="block size-full"><img src={image} alt="" className="size-full object-cover" /></button>
                  {main === index ? <GripVertical className="pointer-events-none absolute left-[5px] top-[6px] size-[17px] text-primary" /> : null}
                  <button type="button" aria-label="Rasmni o'chirish" onClick={() => { setImages((old) => old.filter((_, at) => at !== index)); setMain(0); }} className="absolute right-[4px] top-[4px] grid size-[21px] place-items-center rounded-[5px] bg-white text-ink"><Trash2 className="size-[13px]" /></button>
                </div>
              ))}
            </div>
            <div hidden={own} className="mt-[14px] flex items-center gap-[12px] [&[hidden]]:hidden">
              <button type="button" onClick={() => toast("info", "Fonni olib tashlash uchun AI kaliti hali ulanmagan")} className="flex h-[33px] shrink-0 items-center gap-[8px] whitespace-nowrap rounded-[8px] border border-line px-[12px] text-[12.5px] font-medium tracking-[-0.035em] text-ink"><Sparkles className="size-4" /> Fonni olib tashlash <span className="rounded-[4px] bg-[#d9ccff] px-[5px] py-[1px] text-[10.5px] font-semibold text-[#4a1fc0]">AI</span></button>
              <span className="flex items-center gap-[8px] text-[10px] leading-[1.35] tracking-[-0.03em] text-body"><Move className="size-[16px] shrink-0" /> Rasmlarni sichqoncha bilan sudrab tartibini o&apos;zgartiring.</span>
            </div>
            <Label className="mt-[18px]" text="Nomi" must><input value={draft.name} onChange={(event) => patch({ name: event.target.value })} className={cn(field, "h-[31px] px-[10px] text-[12.5px]")} /></Label>
            <div className="mb-[6px] mt-[14px] text-[12.5px] font-medium tracking-[-0.035em] text-ink">Tavsif</div>
            <div className="rounded-[8px] border border-[#cfd9ea]">
              <div className={cn("h-[31px] items-center gap-[14px] border-b border-line/70 px-[13px] text-ink", own ? "hidden" : "flex")}><Bold className="size-[14px]" /><Italic className="size-[14px]" /><Underline className="mr-1 size-[14px]" /><List className="size-4" /><ListOrdered className="mr-1 size-4" /><Link2 className="size-4" /></div>
              <textarea aria-label="Tavsif" value={draft.description} onChange={(event) => patch({ description: event.target.value })} className="block h-[71px] w-full resize-y bg-transparent px-[12px] py-[7px] text-[12.5px] leading-[1.4] tracking-[-0.035em] text-ink outline-none" />
            </div>
            <Label className="mt-[14px]" text="Toifa" must>
              {own ? <><input list="toifalar" value={draft.category} onChange={(event) => patch({ category: event.target.value, group: undefined })} placeholder={words.ask} className={cn(field, "h-[33px] text-[13px]")} /><datalist id="toifalar">{groups.map((item) => <option key={item.id} value={item.label} />)}</datalist></> : <span className="relative block text-ink">
                <GroupIcon className="pointer-events-none absolute left-[14px] top-1/2 size-[18px] -translate-y-1/2" strokeWidth={1.6} />
                <select value={group?.id} onChange={(event) => { const next = groups.find((item) => item.id === event.target.value) ?? groups[0]; patch({ group: next.id as ProductGroup, category: next.label }); }} className={cn(field, "h-[33px] appearance-none pl-[42px] text-[13px]")}>
                  {groups.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-[11px] top-1/2 size-4 -translate-y-1/2" />
              </span>}
            </Label>
          </Panel>

          <Panel className="px-[17px] pb-[16px] pt-[9px] lg:min-h-[676px]">
            <div className="grid gap-[14px] sm:grid-cols-2">
              <Label text={words.service ? "Narx (bo'sh qolsa: «Narxini so'rang»)" : "Narx"} must={!words.service}><Money value={spaced(draft.price)} onChange={(text) => patch({ price: digits(text) })} /></Label>
              <div>
                <Label text={<>Chegirmali narx <span className="font-normal text-body">(ixtiyoriy)</span></>}><Money value={spaced(draft.salePrice)} onChange={(text) => patch({ salePrice: digits(text) || undefined })} /></Label>
                <div className="mt-[4px] flex h-[17px] items-center gap-[11px] text-[11px] font-medium tracking-[-0.03em] text-[#067a3c]">{off ? <><span className="rounded-[4px] bg-[#d5f4df] px-[8px] py-[1px]">−{off}%</span> {som(draft.price - (draft.salePrice ?? 0))} chegirma</> : null}</div>
              </div>
            </div>
            {first ? <>
            <div className="mt-[5px] border-t border-line/70 pt-[5px] tracking-[-0.035em]">
              <div className="text-[15px] font-bold text-ink">Variantlar</div>
              <div className="text-[12px] leading-tight text-body">{own ? `${first}${second ? ` va ${second.toLowerCase()}` : ""} har xil bo'lsa, shu yerga yozing.` : "Mahsulot uchun o'lcham, rang yoki boshqa variantlarni qo'shing."}</div>
            </div>
            <div className="mt-[10px] flex items-end gap-[14px] text-ink">
              {([["Variant turi 1", first, Ruler], ["Variant turi 2", second, Palette]] as const).filter(([, value]) => value).map(([label, value, Icon]) => (
                <div key={label} className="flex-1">
                  <div className="mb-[5px] text-[11px] font-medium tracking-[-0.035em]">{label}</div>
                  <div className="flex h-[29px] items-center gap-[10px] rounded-[7px] border border-[#cfd9ea] px-[12px] text-[12.5px]"><Icon className="size-[17px]" strokeWidth={1.5} /><span className="flex-1">{value}</span><ChevronDown className="size-4" /></div>
                </div>
              ))}
              <button type="button" aria-label="Variantlarni tozalash" onClick={() => setVariants([])} className="mb-[6px]"><Trash2 className="size-[17px]" strokeWidth={1.7} /></button>
            </div>
            <div className="mb-[7px] mt-[10px] text-[12px] font-semibold tracking-[-0.03em] text-ink">Variantlar ro&apos;yxati <span className="font-normal text-body">({variants.length} ta kombinatsiya)</span></div>
            <div className="panel-scroll overflow-x-auto rounded-[8px] border border-line/60">
              <table className="w-full min-w-[390px] text-[12px] tracking-[-0.03em] text-ink">
                <thead>
                  <tr className="h-[30px] bg-[#f1f5fd] text-left text-[11.5px] [&>th]:font-semibold">
                    <th className="w-[46px] pl-[11px]"><Tick size={14} label="Hammasi" on={variants.length > 0 && checked.length === variants.length} onChange={() => setChecked(checked.length === variants.length ? [] : variants.map((_, index) => index))} /></th>
                    <th>{first}</th>{second ? <th>{second}</th> : null}{words.stock ? <th>Ombor (dona)</th> : null}<th>Narx</th>
                  </tr>
                </thead>
                <tbody>
                  {variants.map((item, index) => (
                    <tr key={index} className="h-[29.3px] border-t border-line/60">
                      <td className="pl-[11px]"><Tick size={14} label={`${item.size} ${item.color}`} on={checked.includes(index)} onChange={() => setChecked(checked.includes(index) ? checked.filter((at) => at !== index) : [...checked, index])} /></td>
                      <td><span className="inline-grid h-[18px] min-w-[32px] place-items-center rounded-[4px] bg-[#e6effe] px-1 text-[11.5px]">{own ? <input aria-label={first} placeholder={first} value={item.size} onChange={(event) => setVariants((old) => old.map((row, at) => (at === index ? { ...row, size: event.target.value } : row)))} className="w-[60px] bg-transparent text-center outline-none" /> : item.size}</span></td>
                      {second ? <td><span className="flex items-center gap-[8px]"><span className="size-[14px] rounded-full border border-[#c5cde0]" style={{ background: dots[item.color] ?? "#cbd5e1" }} />{own ? <input aria-label="Rang" value={item.color} onChange={(event) => setVariants((old) => old.map((row, at) => (at === index ? { ...row, color: event.target.value } : row)))} className="w-[80px] rounded-[5px] border border-line px-1.5 outline-none" /> : item.color}</span></td> : null}
                      {words.stock ? <td>
                        <span className="flex h-[23px] w-[76px] items-center rounded-[6px] border border-line">
                          <input aria-label="Ombor" value={item.stock} onChange={(event) => setStock(index, () => digits(event.target.value))} className="w-full min-w-0 bg-transparent text-center outline-none" />
                          <span className="flex flex-col pr-[7px]">
                            <button type="button" aria-label="Ko'paytirish" onClick={() => setStock(index, (stock) => stock + 1)}><ChevronUp className="size-[10px]" strokeWidth={2.5} /></button>
                            <button type="button" aria-label="Kamaytirish" onClick={() => setStock(index, (stock) => stock - 1)}><ChevronDown className="size-[10px]" strokeWidth={2.5} /></button>
                          </span>
                        </span>
                      </td> : null}
                      <td className="whitespace-nowrap">{som(draft.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" onClick={() => setVariants((old) => [...old, own ? { size: "", color: "", stock: words.stock ? 1 : 10 } : { size: "XXL", color: "Qora", stock: 0 }])} className="mt-[11px] flex h-[30px] items-center gap-[7px] rounded-[8px] border border-line px-[17px] text-[12.5px] font-medium tracking-[-0.03em] text-primary"><Plus className="size-[15px]" /> Variant qo&apos;shish</button>
            </> : null}
            {own && words.stock && !variants.length ? <Label className="mt-[12px]" text="Omborda (dona)"><input inputMode="numeric" value={draft.stock} onChange={(event) => patch({ stock: digits(event.target.value) })} className={cn(field, "h-[31px] px-[10px] text-[12.5px]")} /></Label> : null}
            <div className="mt-[11px] flex items-center gap-[14px] border-t border-line/70 pt-[10px]">
              <Switch checked={draft.active} onChange={(active) => patch({ active })} />
              <div className="tracking-[-0.035em]">
                <div className="text-[13.5px] font-semibold text-ink">{words.service ? "Saytda ko'rinsin" : "Sotuvda"}</div>
                <div className="text-[11.5px] text-body">{words.service ? "Mijoz bu xizmatga saytdan yozila oladi." : `${words.item} saytda ko'rinadi va xarid qilish mumkin.`}</div>
              </div>
            </div>
            <div className="mt-[13px] grid grid-cols-2 gap-[11px] border-t border-line/70 pt-[14px]">
              <Link href="/studio/mahsulotlar" className="grid h-[41px] place-items-center rounded-[9px] border border-[#cfd9ea] text-[13.5px] font-medium tracking-[-0.03em] text-ink">Bekor qilish</Link>
              <button type="button" onClick={save} className="flex h-[41px] items-center justify-center gap-[10px] rounded-[9px] bg-primary text-[14px] font-medium tracking-[-0.02em] text-white"><Check className="size-[18px]" /> Saqlash</button>
            </div>
          </Panel>

          <Panel className="px-[10px] pb-[14px] pt-[10px]">
            <div className="flex items-center gap-[12px] border-b border-line/60 px-[8px] pb-[9px]">
              <Eye className="size-[21px] text-primary" />
              <div className="tracking-[-0.035em]">
                <div className="text-[14.5px] font-bold text-ink">Saytda ko&apos;rinishi</div>
                <div className="whitespace-nowrap text-[10.5px] text-body">{words.item} kartasining taxminiy ko&apos;rinishi.</div>
              </div>
            </div>
            <div className="mt-[8px] rounded-[10px] p-[10px] shadow-[0_3px_16px_rgba(20,50,120,.08)]">
              <div className="relative overflow-hidden rounded-[9px] bg-[#f1f2f6]">
                {big ? <img src={big} alt="" className="h-[226px] w-full object-cover" /> : <span className="grid h-[226px] place-items-center text-[12.5px] text-muted">Rasm tanlang</span>}
                <span className="absolute left-[10px] top-[10px] grid size-[31px] place-items-center rounded-[7px] bg-white text-ink"><Heart className="size-[18px]" /></span>
                {off ? <span className="absolute right-[7px] top-[8px] rounded-[5px] bg-[#e23140] px-[8px] py-[4px] text-[11.5px] font-semibold text-white">−{off}%</span> : null}
              </div>
              <div className="mt-[12px] text-[15px] font-bold leading-tight tracking-[-0.045em] text-ink">{draft.name || `${words.item} nomi`}</div>
              {own ? <p className="mt-[5px] line-clamp-3 text-[12px] leading-[1.4] text-body">{draft.description}</p> : <div className="mt-[7px] flex items-center gap-[6px] text-[12.5px] text-body"><Star className="size-[15px] fill-[#f7a81b] text-[#f7a81b]" /> <b className="font-semibold text-ink">4.8</b> (126 sharh)</div>}
              <div className={cn("mt-[9px] text-[19px] font-bold leading-none tracking-[-0.045em]", off ? "text-[#e0202f]" : "text-ink")}>{own && !draft.price ? "Narxini so'rang" : som(off ? draft.salePrice ?? 0 : draft.price)}</div>
              {off ? <div className="mt-[6px] text-[12.5px] tracking-[-0.03em] text-muted line-through">{som(draft.price)}</div> : null}
              <div className="mt-[12px] flex h-[37px] items-center justify-center gap-[9px] rounded-[8px] bg-gradient-to-b from-[#1479ff] to-[#0050e8] text-[13.5px] font-medium text-white">{words.service ? null : <ShoppingCart className="size-[18px]" />} {own ? action : "Savatga qo'shish"}</div>
            </div>
            <div className="mt-[15px] flex justify-center gap-[9px]">
              {images.slice(0, 3).map((image, index) => <button key={image} type="button" aria-label={`${index + 1}-rasm`} onClick={() => setMain(index)} className={cn("size-[7px] rounded-full", main === index ? "bg-primary" : "bg-[#c8d3e8]")} />)}
            </div>
          </Panel>
        </div>
      </div>
    </ClassicFrame>
  );
}

function Money({ value, onChange }: { value: string; onChange: (text: string) => void }) {
  return (
    <span className="flex h-[30px] overflow-hidden rounded-[7px] border border-[#cfd9ea] focus-within:border-primary">
      <input inputMode="numeric" value={value} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 px-[13px] text-[12.5px] tracking-[-0.02em] text-ink outline-none" />
      <span className="grid w-[53px] shrink-0 place-items-center border-l border-line bg-[#eef3fc] text-[12px] text-ink">so&apos;m</span>
    </span>
  );
}
