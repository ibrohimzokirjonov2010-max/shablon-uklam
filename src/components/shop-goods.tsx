"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Boxes, Check, ChevronLeft, CircleCheck, Copy, EllipsisVertical, Eye, EyeOff, FileText, FolderOpen, ImagePlus, Pencil, Plus, Save, Tag, Trash2, TriangleAlert, Upload, WandSparkles, X } from "lucide-react";
import { Ask, Card, Empty, Field, Find, Head, LEVEL, Pages, Photo, Pick, Pill, Sheet, Stat, Stats, Sum, Switch, Title, box, card, digitsOf, lineBtn, mainBtn, muted, softBtn } from "./shop-kit";
import { ENGRAVED, RING_SIZES } from "@/lib/almaz";
import { cn } from "@/lib/cn";
import type { Product, Variant } from "@/lib/data/types";
import { withDeals } from "@/lib/deals";
import { money } from "@/lib/format";
import { allCategories } from "@/lib/goods";
import { shrinkImage } from "@/lib/image";
import { useWords } from "@/lib/own";
import { readMenuFile } from "@/lib/sheet";
import { LOW, levelOf, lowOf, useShopData, variantName, type ShopData } from "@/lib/shop-panel";

const SIZE = 10;

export function ShopGoods() {
  const params = useSearchParams();
  const app = useShopData();
  const id = params.get("tahrir");
  const old = id ? app.products.find((product) => product.id === id) : undefined;
  if (params.get("yangi") === "1" || old) return <Editor key={old?.id ?? "yangi"} app={app} old={old} />;
  return <List app={app} />;
}

/* ------------------------------------------------------------ list */

function List({ app }: { app: ShopData }) {
  const { products, sections, style, toast, touch } = app;
  const words = useWords();
  const router = useRouter();
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [state, setState] = useState("");
  const [page, setPage] = useState(1);
  const [gone, setGone] = useState<Product | null>(null);
  const [menu, setMenu] = useState<Product | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const cats = allCategories(sections, products).map((one) => one.title);
  const levelIs = (product: Product) => levelOf(product.stock, lowOf(product));
  const low = products.filter((product) => !product.draft && levelIs(product) !== "bor").length;
  const live = useMemo(() => new Map(withDeals(products, style.deals).map((product) => [product.id, product.salePrice])), [products, style.deals]);
  const shown = products.filter((product) => (!category || product.category === category) && (!state || (state === "faol" ? product.active && !product.draft : state === "qoralama" ? product.draft : state === "yashirin" ? !product.active && !product.draft : !product.draft && levelIs(product) !== "bor")) && `${product.name} ${product.sku} ${product.category} ${(product.tags ?? []).join(" ")}`.toLowerCase().includes(text.trim().toLowerCase()));
  const at = Math.min(page, Math.max(1, Math.ceil(shown.length / SIZE)));
  const rows = shown.slice((at - 1) * SIZE, at * SIZE);
  const reset = (set: (value: string) => void) => (value: string) => { set(value); setPage(1); };
  const edit = (product: Product) => router.push(`/kabinet/mahsulotlar?tahrir=${product.id}`);
  const flip = (product: Product) => { app.upsertProduct({ ...product, active: !product.active, draft: false }); touch(); toast("success", product.active ? "Saytdan yashirildi" : "Saytda ko'rinadi"); };
  const twin = (product: Product) => { app.upsertProduct({ ...product, id: app.newId("p"), name: `${product.name} (nusxa)`, sku: `${product.sku}-N`, active: false, draft: true }); touch(); toast("success", "Nusxa qoralamaga qo'shildi"); };
  const drop = (product: Product) => { app.removeProduct(product.id); touch(); toast("success", `${product.name} o'chirildi`); };
  const load = async (picked?: File) => {
    if (!picked) return;
    try {
      const list = (await readMenuFile(picked)).filter((row) => row.name.trim());
      if (!list.length) { toast("error", "Jadvalda nom topilmadi. Ustunlar: nomi, bo'limi, narxi."); return; }
      list.slice(0, 300).forEach((row, index) => { const price = digitsOf(row.price); app.upsertProduct({ id: app.newId("p"), name: row.name.trim().slice(0, 80), sku: skuOf(row.name, products.length + index + 1), category: row.category.trim() || cats[0] || "Boshqa", price, hidePrice: !price, stock: 0, active: true, image: "", description: "", sizes: [], colors: [] }); });
      touch();
      toast("success", `${Math.min(300, list.length)} ta ${words.item.toLowerCase()} qo'shildi`);
    } catch { toast("error", "Fayl o'qilmadi. Excel yoki CSV fayl tanlang."); }
  };
  const mark = (product: Product) => product.draft ? <Pill tone="gray">Qoralama</Pill> : product.active ? <Pill tone="green">Saytda</Pill> : <Pill tone="gray">Yashirin</Pill>;
  const cost = (product: Product) => { const sale = live.get(product.id); return !product.price || product.hidePrice ? <span className={muted}>Narxini so&apos;rang</span> : <><b className="whitespace-nowrap tabular-nums">{money(sale || product.price, style.currency)}</b>{sale && sale < product.price ? <s className={cn("block whitespace-nowrap text-[14px] font-normal tabular-nums", muted)}>{money(product.price, style.currency)}</s> : null}</>; };
  const kinds = (product: Product) => [product.sizes.join(", "), product.colors.length ? `${product.colors.length} rang` : ""].filter(Boolean).join(", ") || product.sku;
  return (
    <>
      <Head title={words.goods}>
        <button type="button" onClick={() => file.current?.click()} className={cn(lineBtn, "h-[48px] px-5 text-[15.5px]")}><Upload className="size-5" /><span className="max-md:sr-only">Exceldan yuklash</span></button>
        <input ref={file} type="file" accept=".xlsx,.xls,.csv,.txt" className="sr-only" tabIndex={-1} aria-label="Excel fayl" onChange={(event) => { void load(event.target.files?.[0]); event.target.value = ""; }} />
        <button type="button" onClick={() => router.push("/kabinet/mahsulotlar?yangi=1")} className={cn(mainBtn, "h-[48px] px-5 text-[15.5px]")}><Plus className="size-5" /><span>{words.item}<span className="max-md:hidden"> qo&apos;shish</span></span></button>
      </Head>
      <Stats>
        <Stat icon={Boxes} label={`Jami ${words.goods.toLowerCase()}`} value={`${products.length} ta`} on={!state} onClick={() => reset(setState)("")} />
        <Stat icon={CircleCheck} tone="green" label="Saytda ko'rinadi" value={`${products.filter((product) => product.active && !product.draft).length} ta`} on={state === "faol"} onClick={() => reset(setState)("faol")} />
        <Stat icon={FileText} label="Qoralama" value={`${products.filter((product) => product.draft).length} ta`} on={state === "qoralama"} onClick={() => reset(setState)("qoralama")} />
        {words.stock ? <Stat icon={TriangleAlert} tone="red" label="Kam qolgan" value={`${low} ta`} on={state === "kam"} onClick={() => reset(setState)("kam")} /> : <Stat icon={EyeOff} tone="amber" label="Yashirin" value={`${products.filter((product) => !product.active && !product.draft).length} ta`} on={state === "yashirin"} onClick={() => reset(setState)("yashirin")} />}
      </Stats>
      <Card className="max-md:!border-0 max-md:!bg-transparent max-md:!shadow-none">
        <div className="grid grid-cols-2 gap-2.5 pb-3 md:flex md:p-4"><Find value={text} set={reset(setText)} hint="Nomi, kodi yoki bo'limi" className="col-span-2 md:max-w-[460px] md:flex-1" /><span className="hidden flex-1 md:block" /><Pick label="Kategoriya" icon={FolderOpen} value={category} set={reset(setCategory)} options={[["", "Barcha bo'lim"], ...cats.map((one) => [one, one] as const)]} className="md:w-[210px]" /><Pick label="Holat" icon={Tag} value={state} set={reset(setState)} options={[["", "Barcha holat"], ["faol", "Saytda"], ["yashirin", "Yashirin"], ["qoralama", "Qoralama"], ...(words.stock ? [["kam", "Kam qolgan"] as const] : [])]} className="md:w-[185px]" /></div>
        {rows.length ? (
          <>
            <table className="hidden w-full text-left text-[15.5px] xl:table">
              <thead><tr className="bg-[#F3F0FB] text-[14.5px] font-bold text-[#3B3463] [&>th]:h-[44px] [&>th]:px-3"><th className="!pl-5">{words.item}</th><th>Bo&apos;lim</th><th>Narxi</th>{words.stock ? <th>Qoldiq</th> : null}<th>Holat</th><th className="!pr-5 text-right">Amallar</th></tr></thead>
              <tbody>{rows.map((product) => <tr key={product.id} onClick={() => edit(product)} className="cursor-pointer border-t border-[#EDE8F7] hover:bg-[#FBF8FF] [&>td]:px-3 [&>td]:py-2.5">
                <td className="!pl-5"><span className="flex items-center gap-3.5"><Photo src={product.image} size={54} className={product.active ? "" : "opacity-55"} /><span className="min-w-0 leading-tight"><button type="button" onClick={(event) => { event.stopPropagation(); edit(product); }} className="block max-w-[300px] truncate text-left text-[16px] font-bold hover:underline">{product.name}</button><span className={cn("block max-w-[300px] truncate text-[14px]", muted)}>{kinds(product)}</span></span></span></td>
                <td><Pill>{product.category}</Pill></td><td>{cost(product)}</td>
                {words.stock ? <td><Pill tone={LEVEL[levelIs(product)][1]}>{product.stock} ta</Pill></td> : null}<td>{mark(product)}</td>
                <td className="!pr-5"><span className="flex justify-end gap-1.5" onClick={(event) => event.stopPropagation()}><button type="button" title="Tahrirlash" aria-label={`${product.name}: tahrirlash`} onClick={() => edit(product)} className={cn(softBtn, "size-11")}><Pencil className="size-5" /></button><button type="button" title={product.active ? "Saytdan yashirish" : "Saytda ko'rsatish"} aria-label={`${product.name}: ${product.active ? "yashirish" : "ko'rsatish"}`} onClick={() => flip(product)} className={cn(softBtn, "size-11")}>{product.active ? <EyeOff className="size-5" /> : <Eye className="size-5" />}</button><button type="button" title="Nusxa olish" aria-label={`${product.name}: nusxa`} onClick={() => twin(product)} className={cn(softBtn, "size-11")}><Copy className="size-5" /></button><button type="button" title="O'chirish" aria-label={`${product.name}: o'chirish`} onClick={() => setGone(product)} className="grid size-11 place-items-center rounded-[12px] border border-[#FFC9CD] bg-[#FFF2F3] text-[#C4131F] hover:bg-[#FFE1E3]"><Trash2 className="size-5" /></button></span></td>
              </tr>)}</tbody>
            </table>
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2 md:p-4 md:pt-0 xl:hidden">{rows.map((product) => <li key={product.id} className={cn(card, "flex items-center gap-1 p-2.5")}>
              <button type="button" onClick={() => edit(product)} className="flex min-w-0 flex-1 items-center gap-3 text-left"><Photo src={product.image} size={78} className={product.active ? "" : "opacity-55"} /><span className="min-w-0 flex-1 leading-tight"><b className="line-clamp-2 text-[17px] font-bold tracking-[-0.02em]">{product.name}</b><span className={cn("mt-0.5 block truncate text-[14.5px]", muted)}>{product.category}</span><span className="mt-1 block text-[16.5px]">{cost(product)}</span></span><span className="flex shrink-0 flex-col items-end gap-1.5">{mark(product)}{words.stock ? <Pill tone={LEVEL[levelIs(product)][1]}>{product.stock} ta</Pill> : null}</span></button>
              <button type="button" aria-label={`${product.name}: amallar`} onClick={() => setMenu(product)} className="grid h-14 w-11 shrink-0 place-items-center rounded-[12px] hover:bg-[#F3F0FB]"><EllipsisVertical className="size-6" /></button>
            </li>)}</ul>
            <div className="border-[#EDE8F7] md:border-t"><Pages page={at} set={setPage} total={shown.length} size={SIZE} word={words.item.toLowerCase()} /></div>
          </>
        ) : products.length ? <Empty icon={Boxes} title="Hech narsa topilmadi" text="Boshqa so'z yozing yoki filtrlarni olib tashlang."><button type="button" onClick={() => { setText(""); setCategory(""); setState(""); }} className={cn(lineBtn, "h-12 px-5 text-[15.5px]")}>Filtrlarni tozalash</button></Empty> : <Empty icon={Boxes} title={`Hali ${words.item.toLowerCase()} yo'q`} text="Bittadan qo'shing yoki Excel ro'yxatini yuklang."><button type="button" onClick={() => router.push("/kabinet/mahsulotlar?yangi=1")} className={cn(mainBtn, "h-12 px-6 text-[16px]")}><Plus className="size-5" />{words.item} qo&apos;shish</button></Empty>}
      </Card>
      {menu ? <Sheet title={menu.name} close={() => setMenu(null)}>{([["Tahrirlash", Pencil, () => edit(menu)], [menu.active ? "Saytdan yashirish" : "Saytda ko'rsatish", menu.active ? EyeOff : Eye, () => flip(menu)], ["Nusxa olish", Copy, () => twin(menu)], ["O'chirish", Trash2, () => setGone(menu)]] as const).map(([label, Icon, act], index) => <button key={label} type="button" onClick={() => { setMenu(null); act(); }} className={cn("flex min-h-[56px] w-full items-center gap-4 border-b border-[#EDE8F7] text-left text-[17.5px] font-bold last:border-0", index === 3 && "text-[#B5121F]")}><Icon className="size-[22px]" />{label}</button>)}</Sheet> : null}
      {gone ? <Ask title={`${gone.name} o'chirilsinmi?`} text="Uni qaytarib bo'lmaydi. Vaqtincha kerak bo'lmasa, saytdan yashirib qo'ying." yes="O'chirish" act={() => drop(gone)} close={() => setGone(null)} /> : null}
    </>
  );
}

/* ------------------------------------------------------------ one product */

const latin = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, "");
const skuOf = (name: string, count: number) => `${latin(name).slice(0, 3) || "MHS"}-${String(count).padStart(3, "0")}`;
const COLORS: [string, string][] = [["Qora", "#111111"], ["Oq", "#FFFFFF"], ["Kulrang", "#8E8E93"], ["Ko'k", "#1F4FBF"], ["Qizil", "#C8202F"], ["Yashil", "#1F8A4C"], ["Bej", "#D9C3A0"], ["Jigarrang", "#6B4226"], ["Pushti", "#F29AB8"], ["Sariq", "#F2C230"]];
const hue = (name: string) => COLORS.find(([one]) => one.toLowerCase() === name.toLowerCase())?.[1];
const Dot = ({ name }: { name: string }) => hue(name) ? <i className="size-4 shrink-0 rounded-full border border-[#B9B0D3]" style={{ background: hue(name) }} /> : null;
const SETS: Record<string, string[]> = { kiyim: ["XS", "S", "M", "L", "XL", "XXL"], uzuk: RING_SIZES, oyoq: ["38", "39", "40", "41", "42", "43", "44"] };
const STEPS = ["Asosiy", "Rasm va narx", "Variantlar"];

function Editor({ app, old }: { app: ShopData; old?: Product }) {
  const { products, sections, style, toast, touch } = app;
  const words = useWords();
  const router = useRouter();
  const cats = allCategories(sections, products).map((one) => one.title);
  const [form, setForm] = useState<Product>(() => old ?? { id: app.newId("p"), name: "", sku: "", category: cats[0] ?? "", price: 0, stock: 0, active: true, image: "", description: "", sizes: [], colors: [], minStock: LOW });
  const [step, setStep] = useState(0);
  const [error, setError] = useState<Partial<Record<"name" | "category" | "photo" | "sale", string>>>({});
  const [ask, setAsk] = useState<"" | "size" | "color" | "category" | "drop">("");
  const [typed, setTyped] = useState("");
  const [tag, setTag] = useState("");
  const [busy, setBusy] = useState(false);
  const [same, setSame] = useState("");
  const patch = (change: Partial<Product>) => { setForm((now) => ({ ...now, ...change })); setError({}); };
  const photos = [form.image, ...(form.images ?? [])].filter(Boolean);
  const setPhotos = (list: string[]) => patch({ image: list[0] ?? "", images: list.slice(1) });
  const base = form.sku || skuOf(form.name, products.length + 1);
  const jewel = style.design === "taqinchoq-c1" || /uzuk|taqinchoq|kumush|tilla/i.test(`${form.category} ${form.name}`);
  const shoe = /poyabzal|krossovk|tufli|etik|shippak/i.test(`${form.category} ${form.name}`);
  const off = form.salePrice && form.price ? Math.round((1 - form.salePrice / form.price) * 100) : 0;
  /** Every size with every colour; what was counted before stays. */
  const cross = (sizes: string[], colors: string[], from = form.variants ?? []): Variant[] | undefined => {
    if (!sizes.length && !colors.length) return undefined;
    // The first split shares out what is already there, so the total never changes by itself.
    const cells = (sizes.length || 1) * (colors.length || 1);
    const share = (index: number) => (from.length ? 0 : Math.floor(form.stock / cells) + (index < form.stock % cells ? 1 : 0));
    return (sizes.length ? sizes : [""]).flatMap((size, row) => (colors.length ? colors : [""]).map((color, column) => {
      const kept = from.find((one) => one.size === size && one.color === color);
      return kept ?? { size, color, sku: [base, latin(color).slice(0, 3), latin(size)].filter(Boolean).join("-"), stock: share(row * (colors.length || 1) + column) };
    }));
  };
  const setKinds = (sizes: string[], colors: string[]) => patch({ sizes, colors, variants: cross(sizes, colors) });
  const variants = form.variants ?? (old && (old.sizes.length || old.colors.length) && words.stock ? cross(old.sizes, old.colors, []) : undefined);
  const setVariant = (index: number, change: Partial<Variant>) => patch({ variants: variants!.map((one, at) => (at === index ? { ...one, ...change } : one)) });
  const pieces = variants ? variants.reduce((sum, one) => sum + one.stock, 0) : form.stock;
  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    const list: string[] = [];
    for (const file of [...files].slice(0, 6 - photos.length)) { try { list.push(await shrinkImage(file, 900)); } catch { setError({ photo: `"${file.name}" ochilmadi. JPG yoki PNG tanlang.` }); } }
    setBusy(false);
    if (list.length) setPhotos([...photos, ...list]);
  };
  const check = () => {
    const wrong: typeof error = {};
    if (!form.name.trim()) wrong.name = `${words.item} nomini yozing`;
    if (!form.category.trim()) wrong.category = "Bo'limni tanlang";
    if (form.salePrice && form.salePrice >= form.price) wrong.sale = "Chegirma narxi asosiy narxdan past bo'lsin";
    setError(wrong);
    if (Object.keys(wrong).length) setStep(wrong.name || wrong.category ? 0 : 1);
    return !Object.keys(wrong).length;
  };
  const save = (draft: boolean) => {
    if (draft ? !form.name.trim() : !check()) { if (draft) { setError({ name: `Qoralamaga ham nom kerak` }); setStep(0); } return; }
    const next: Product = { ...form, name: form.name.trim(), sku: base, category: form.category.trim() || cats[0] || "Boshqa", description: form.description.trim(), salePrice: form.salePrice || undefined, hidePrice: !form.price, variants, stock: pieces, draft: draft || undefined, active: draft ? false : form.active };
    app.upsertProduct(next);
    if (!old && words.stock) app.logNew(next);
    touch();
    toast("success", draft ? "Qoralama saqlandi" : old ? "O'zgarishlar saqlandi" : `${next.name} qo'shildi`);
    router.push("/kabinet/mahsulotlar");
  };
  const page = (index: number) => (step === index ? "" : "max-md:hidden");
  const chip = "inline-flex min-h-11 items-center gap-2 rounded-[11px] bg-[#EDE2FF] pl-3.5 text-[16px] font-bold text-[#4A08A8]";
  const addKind = (value: string) => { const list = value.split(jewel ? /[;\s]+|,(?!\d)/ : ",").map((one) => one.trim().slice(0, 24)).filter(Boolean); if (ask === "size") setKinds([...new Set([...form.sizes, ...list])].slice(0, 20), form.colors); else setKinds(form.sizes, [...new Set([...form.colors, ...list])].slice(0, 12)); };
  const engraved = (form.tags ?? []).some((one) => one.toLowerCase() === ENGRAVED.toLowerCase());
  const options = ask === "size" ? (jewel ? SETS.uzuk : shoe ? SETS.oyoq : SETS.kiyim) : COLORS.map(([name]) => name);
  const have = ask === "size" ? form.sizes : form.colors;
  return (
    <form onSubmit={(event) => { event.preventDefault(); if (step < 2 && window.innerWidth < 768) { if (step === 0 && !form.name.trim()) { check(); return; } setStep(step + 1); window.scrollTo({ top: 0 }); } else save(false); }}>
      <Head title={old ? "Tahrirlash" : `${words.item} qo'shish`} sub={old ? old.name : `Yangi ${words.item.toLowerCase()}ni do'koningizga qo'shing`} back="/kabinet/mahsulotlar" />
      <ol className="mb-4 grid grid-cols-3 gap-2 md:hidden">{STEPS.map((name, index) => <li key={name}><button type="button" aria-current={step === index ? "step" : undefined} onClick={() => setStep(index)} className="flex w-full flex-col items-center gap-1.5 text-[14.5px] font-bold"><span className={cn("grid size-10 place-items-center rounded-full text-[16px]", step === index ? "bg-[#6A11E8] text-white" : index < step ? "border-2 border-[#6A11E8] bg-[#EDE2FF] text-[#5A0BCB]" : "bg-[#E4DFF0] text-[#4B4569]")}>{index < step ? <Check className="size-5" strokeWidth={3} /> : index + 1}</span><span className={step === index ? "text-[#5A0BCB]" : ""}>{index === 2 && !words.stock ? "Holati" : name}</span></button></li>)}</ol>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1fr)_350px]">
        <div className="contents xl:grid xl:gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className={cn("grid content-start gap-4 p-4 md:p-5", page(0))}>
              <Title>Asosiy ma&apos;lumotlar</Title>
              <Field label="Nomi" must error={error.name}><input value={form.name} maxLength={80} onChange={(event) => patch({ name: event.target.value })} placeholder={words.stock ? "Masalan: Hudi (qora)" : "Masalan: Konditsioner o'rnatish"} className={cn(box, "h-[52px] text-[17px] font-semibold", error.name && "!border-[#C4131F]")} /></Field>
              <Field label="Tavsif" note="ixtiyoriy"><textarea rows={5} maxLength={600} value={form.description} onChange={(event) => patch({ description: event.target.value })} placeholder={words.stock ? "Matosi, kimga mosligi, parvarishi" : "Nima qilinadi, qancha vaqt oladi, narxga nima kiradi"} className={cn(box, "py-3")} />{style.design === "soat-c8" ? <span className="mt-1.5 block text-[15px] font-normal text-[#4B4569]">Xususiyatlarni har qatorga bittadan yozing: Diametri: 40 mm, Tasmasi: Charm. Saytdagi filtr shulardan yig&apos;iladi. Bir nechta rang bo&apos;lsa, rasmlarni ranglar tartibida, har rangga teng sonda qo&apos;ying. Yangi modelga &quot;Yangi&quot; tegini yozing.</span> : style.design === "taqinchoq-c1" ? <span className="mt-1.5 block text-[15px] font-normal text-[#4B4569]">Materiali va toshini alohida qatorga yozing, masalan: Materiali: Kumush 925 proba. Saytda narx ostida chiqadi.</span> : style.design === "elektronika-c1" ? <span className="mt-1.5 block text-[15px] font-normal text-[#4B4569]">Birinchi qator qisqa tavsif. Keyingi har bir qator saytda belgi bilan chiqadi. Qutidagilar uchun: Qutida: kabel; adapter. Yangi mahsulotga &quot;Yangi&quot; tegini qo&apos;ying.</span> : style.design === "soat-c6" || style.design === "soat-c7" ? <span className="mt-1.5 block text-[15px] font-normal text-[#4B4569]">Xususiyatlarni har qatorga bittadan yozing, masalan: Oynasi: Safir. Saytda jadval bo&apos;lib chiqadi.</span> : null}</Field>
            </Card>
            <Card className={cn("p-4 md:p-5", page(1))}>
              <Title sub={`${photos.length}/6 ta, birinchisi asosiy`}>Rasmlar</Title>
              <div className="mt-3 grid grid-cols-3 gap-2.5">{photos.map((image, index) => <div key={index} className={cn("relative overflow-hidden rounded-[14px] bg-[#F1EEF8]", index === 0 && "col-span-2 row-span-2")}><img src={image} alt={`${index + 1}-rasm`} className="aspect-square size-full object-contain" />{index ? <button type="button" onClick={() => setPhotos([image, ...photos.filter((_, at) => at !== index)])} className="absolute inset-x-1 bottom-1 min-h-8 rounded-[9px] bg-white/95 text-[13.5px] font-bold">Asosiy</button> : <span className="absolute bottom-2 left-2 rounded-[9px] bg-[#6A11E8] px-3 py-1 text-[14px] font-bold text-white">Asosiy rasm</span>}<button type="button" aria-label={`${index + 1}-rasmni o'chirish`} onClick={() => setPhotos(photos.filter((_, at) => at !== index))} className="absolute right-1.5 top-1.5 grid size-9 place-items-center rounded-full bg-white shadow"><X className="size-5" /></button></div>)}
                {photos.length < 6 ? <label className={cn("flex aspect-square cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[14px] border-2 border-dashed border-[#B78FF0] text-center text-[15px] font-bold text-[#5A0BCB] focus-within:bg-[#F6F0FF] hover:bg-[#F6F0FF]", !photos.length && "col-span-3 !aspect-auto min-h-[210px]")}><ImagePlus className="size-8" strokeWidth={1.7} />{busy ? "Yuklanmoqda..." : "Rasm qo'shish"}<input type="file" accept="image/*" multiple className="sr-only" onChange={(event) => { void add(event.target.files); event.target.value = ""; }} /></label> : null}</div>
              {error.photo ? <p role="alert" className="mt-2 text-[14.5px] font-semibold text-[#B5121F]">{error.photo}</p> : null}
            </Card>
          </div>

          <Card className={cn("p-4 md:p-5", page(1))}>
            <Title>Narx</Title>
            <div className="mt-3 grid items-end gap-4 md:grid-cols-[1fr_1fr_auto]">
              <Field label="Asosiy narx" note="bo'sh qolsa, saytda “Narxini so'rang” chiqadi"><Sum label="Asosiy narx" value={form.price} set={(price) => patch({ price })} unit={style.currency === "usd" ? "$" : "so'm"} /></Field>
              <Field label="Chegirma narxi" note="ixtiyoriy" error={error.sale}><Sum label="Chegirma narxi" value={form.salePrice ?? 0} set={(salePrice) => patch({ salePrice: salePrice || undefined })} unit={style.currency === "usd" ? "$" : "so'm"} /></Field>
              <div className={cn("flex h-12 items-center gap-3 rounded-[12px] px-4 font-bold", off > 0 ? "bg-[#DDF6DF] text-[#0B6A1C]" : "bg-[#F3F0FB] text-[#5B5480]")}><Tag className="size-5" />{off > 0 ? `Chegirma ${off}%` : "Chegirma yo'q"}</div>
            </div>
          </Card>

          {words.stock ? (
            <Card className={cn("p-4 md:p-5", page(2))}>
              <Title sub="Mijoz saytda shulardan tanlaydi">Variantlar</Title>
              {([["O'lchamlar", form.sizes, "size"], ["Ranglar", form.colors, "color"]] as const).map(([label, list, kind]) => <div key={kind} className="mt-4 border-t border-[#EDE8F7] pt-3"><div className="flex items-center justify-between gap-3"><b className="text-[16px]">{label} <span className={cn("font-semibold", muted)}>({list.length} ta)</span></b><button type="button" onClick={() => { setAsk(kind); setTyped(""); }} className={cn(lineBtn, "h-11 px-4 text-[15px]")}><Plus className="size-5" />{kind === "size" ? "O'lcham" : "Rang"}</button></div>{list.length ? <div className="mt-2.5 flex flex-wrap gap-2">{list.map((one) => <span key={one} className={chip}>{kind === "color" ? <Dot name={one} /> : null}{one}<button type="button" aria-label={`${one}ni olib tashlash`} onClick={() => (kind === "size" ? setKinds(form.sizes.filter((item) => item !== one), form.colors) : setKinds(form.sizes, form.colors.filter((item) => item !== one)))} className="grid size-11 place-items-center"><X className="size-[18px]" /></button></span>)}</div> : null}</div>)}
              {variants ? (
                <div className="mt-4 border-t border-[#EDE8F7] pt-4">
                  <div className="flex flex-wrap items-center gap-3"><b className="mr-auto text-[16px]">Har birining qoldig&apos;i <span className={cn("font-semibold", muted)}>({variants.length} ta variant, jami {pieces} dona)</span></b><span className="flex gap-2"><input aria-label="Hammasiga bir xil son" inputMode="numeric" placeholder="Son" value={same} onChange={(event) => setSame(event.target.value.replace(/\D/g, "").slice(0, 5))} className={cn(box, "h-11 !w-[84px] text-center")} /><button type="button" disabled={!same} onClick={() => patch({ variants: variants.map((one) => ({ ...one, stock: Number(same) })) })} className={cn(softBtn, "h-11 px-4 text-[15px]")}><WandSparkles className="size-5" />Hammasiga</button></span></div>
                  <ul className="mt-3 divide-y divide-[#EDE8F7] rounded-[14px] border border-[#E5DFF4]">{variants.map((one, index) => <li key={variantName(one)} className="flex items-center gap-3 px-3 py-2"><Photo src={form.image} size={44} className="max-[380px]:hidden" /><span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5"><Dot name={one.color} /><b className="text-[16px]">{variantName(one)}</b><input aria-label={`${variantName(one)} kodi`} value={one.sku} maxLength={30} onChange={(event) => setVariant(index, { sku: event.target.value.toUpperCase() })} className={cn("h-9 w-full min-w-0 rounded-[8px] bg-transparent text-[14.5px] outline-none focus:bg-[#F3F0FB] md:ml-auto md:w-[200px] md:px-2", muted)} /></span><span className="relative"><input aria-label={`${variantName(one)} qoldig'i`} inputMode="numeric" value={one.stock || ""} placeholder="0" onChange={(event) => setVariant(index, { stock: digitsOf(event.target.value, 5) })} className={cn(box, "h-11 !w-[96px] !pr-9 text-right font-bold tabular-nums")} /><span className={cn("pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14.5px]", muted)}>ta</span></span></li>)}</ul>
                </div>
              ) : <div className="mt-4 border-t border-[#EDE8F7] pt-4"><Field label="Ombordagi soni" className="max-w-[220px]"><Sum label="Ombordagi soni" unit="ta" value={form.stock} set={(stock) => patch({ stock })} /></Field></div>}
            </Card>
          ) : null}
        </div>

        <div className="grid gap-4">
          <Card className={cn("p-4 md:p-5", page(2))}>
            <div className="flex items-center justify-between gap-3"><Title sub={form.active ? "Do'koningizda ko'rinadi va sotiladi" : "Mijozlar ko'rmaydi"}>{form.active ? "Saytda ko'rinadi" : "Yashirin"}</Title><Switch on={form.active} set={(active) => patch({ active })} label="Saytda ko'rinsin" /></div>
            {style.design === "soat-c8" ? <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EDE8F7] pt-3"><span className="text-[15.5px] leading-snug"><b className="block">Bosh sahifada chiqsin</b><span className={muted}>Tanlangan soatlar qatorida</span></span><Switch on={Boolean(form.featured)} set={(featured) => patch({ featured })} label="Bosh sahifada" /></div> : null}
            {style.design === "taqinchoq-c1" ? <><div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EDE8F7] pt-3"><span className="text-[15.5px] leading-snug"><b className="block">Ism yoziladi</b><span className={muted}>Mijoz yozuvni saytda kiritadi</span></span><Switch on={engraved} set={(on) => patch({ tags: [...(form.tags ?? []).filter((one) => one.toLowerCase() !== ENGRAVED.toLowerCase()), ...(on ? [ENGRAVED] : [])] })} label="Ism yoziladi" /></div><div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EDE8F7] pt-3"><span className="text-[15.5px] leading-snug"><b className="block">Katalogda katta chiqsin</b><span className={muted}>Eng chiroyli 1 yoki 2 tasiga yoqing</span></span><Switch on={Boolean(form.featured)} set={(featured) => patch({ featured })} label="Katta rasm" /></div></> : null}
            {words.stock ? <><div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EDE8F7] pt-3"><span className="text-[15.5px] leading-snug"><b className="block">Tugasa, o&apos;zi yashirinsin</b><span className={muted}>Qoldiq 0 bo&apos;lganda</span></span><Switch on={Boolean(form.autoOut)} set={(autoOut) => patch({ autoOut })} label="Tugasa yashirish" /></div><div className="mt-3 border-t border-[#EDE8F7] pt-3"><Field label="Qancha qolsa ogohlantirilsin"><Sum label="Ogohlantirish chegarasi" unit="ta" value={form.minStock ?? LOW} set={(minStock) => patch({ minStock: Math.min(999, minStock) })} /></Field></div></> : null}
          </Card>
          <Card className={cn("grid gap-4 p-4 md:p-5", page(0))}>
            <Field label="Bo'lim" must error={error.category}><Pick label="Bo'lim" icon={FolderOpen} value={form.category} set={(value) => { if (value === "+") { setAsk("category"); setTyped(""); } else patch({ category: value }); }} options={[...(cats.includes(form.category) ? [] : [[form.category, form.category || "Tanlang"] as const]), ...cats.map((one) => [one, one] as const), ["+", "+ Yangi bo'lim"]]} /></Field>
            {words.stock ? <Field label="Brend" note="ixtiyoriy"><input value={form.brand ?? ""} maxLength={40} onChange={(event) => patch({ brand: event.target.value })} className={cn(box, "h-12")} /></Field> : null}
            <Field label="Kodi (SKU)" note="o'zi yoziladi"><input value={form.sku} maxLength={30} placeholder={base} onChange={(event) => patch({ sku: event.target.value.toUpperCase() })} className={cn(box, "h-12")} /></Field>
            <Field label="Teglar" note="qidiruv uchun"><input value={tag} maxLength={24} placeholder="Yozib, Enter bosing" onChange={(event) => setTag(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); if (tag.trim()) patch({ tags: [...new Set([...(form.tags ?? []), tag.trim().toLowerCase()])].slice(0, 10) }); setTag(""); } }} className={cn(box, "h-12")} /></Field>
            {form.tags?.length ? <div className="-mt-2 flex flex-wrap gap-2">{form.tags.map((one) => <span key={one} className={cn(chip, "!min-h-10 !text-[15px]")}>{one}<button type="button" aria-label={`${one} tegini olib tashlash`} onClick={() => patch({ tags: form.tags!.filter((item) => item !== one) })} className="grid size-10 place-items-center"><X className="size-4" /></button></span>)}</div> : null}
          </Card>
        </div>
      </div>

      <div className="sticky bottom-0 z-20 -mx-4 mt-4 flex gap-2.5 border-t border-[#E5DFF4] bg-white/95 px-4 py-3 backdrop-blur max-md:bottom-[88px] max-md:rounded-[18px] max-md:border md:-mx-6 md:justify-end md:px-6">
        {old ? <button type="button" onClick={() => setAsk("drop")} aria-label="O'chirish" className="grid h-[52px] w-[52px] place-items-center rounded-[12px] border border-[#FFC9CD] bg-[#FFF2F3] text-[#C4131F] md:mr-auto"><Trash2 className="size-5" /></button> : null}
        <button type="button" onClick={() => (step && window.innerWidth < 768 ? setStep(step - 1) : router.push("/kabinet/mahsulotlar"))} aria-label="Orqaga" className={cn(softBtn, "h-[52px] px-4 text-[16px] md:px-5")}><ChevronLeft className="size-5" /><span className="max-md:hidden">Orqaga</span></button>
        {old && !old.draft ? null : <button type="button" onClick={() => save(true)} className={cn(lineBtn, "h-[52px] px-5 text-[16px] max-md:hidden")}><Save className="size-5" />Qoralama</button>}
        <button type="submit" className={cn(mainBtn, "h-[52px] flex-1 px-7 text-[16.5px] md:flex-none")}>{step < 2 ? <span className="md:hidden">Davom etish</span> : null}<span className={cn("inline-flex items-center gap-2.5", step < 2 && "max-md:hidden")}><Check className="size-5" strokeWidth={3} />{old ? "Saqlash" : `${words.item}ni qo'shish`}</span></button>
      </div>

      {ask === "size" || ask === "color" ? (
        <Sheet title={ask === "size" ? "O'lcham qo'shish" : "Rang qo'shish"} close={() => setAsk("")}>
          <div className="flex flex-wrap gap-2.5">{options.map((one) => { const on = have.includes(one); return <button key={one} type="button" aria-pressed={on} onClick={() => (on ? (ask === "size" ? setKinds(form.sizes.filter((item) => item !== one), form.colors) : setKinds(form.sizes, form.colors.filter((item) => item !== one))) : addKind(one))} className={cn("inline-flex min-h-[50px] min-w-[58px] items-center justify-center gap-2 rounded-[13px] border-2 px-4 text-[17px] font-bold", on ? "border-[#6A11E8] bg-[#EDE2FF] text-[#4A08A8]" : "border-[#DAD3EC]")}>{ask === "color" ? <Dot name={one} /> : null}{one}</button>; })}</div>
          <div className="mt-5 flex gap-2.5"><input aria-label="O'zingiz yozing" value={typed} placeholder={ask === "size" ? (jewel ? "Boshqasi: 22,5 yoki 45 sm" : "Boshqasi: 48, 50") : "Boshqasi: To'q yashil"} onChange={(event) => setTyped(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addKind(typed); setTyped(""); } }} className={cn(box, "h-[52px]")} /><button type="button" disabled={!typed.trim()} onClick={() => { addKind(typed); setTyped(""); }} className={cn(lineBtn, "h-[52px] px-5")}>Qo&apos;shish</button></div>
          <button type="button" onClick={() => setAsk("")} className={cn(mainBtn, "mt-4 h-[52px] w-full text-[17px]")}>Tayyor</button>
        </Sheet>
      ) : null}
      {ask === "category" ? <Sheet title="Yangi bo'lim" close={() => setAsk("")}><input autoFocus aria-label="Bo'lim nomi" value={typed} maxLength={40} placeholder={words.ask} onChange={(event) => setTyped(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); if (typed.trim()) { patch({ category: typed.trim() }); setAsk(""); } } }} className={cn(box, "h-[52px]")} /><button type="button" disabled={!typed.trim()} onClick={() => { patch({ category: typed.trim() }); setAsk(""); }} className={cn(mainBtn, "mt-4 h-[52px] w-full text-[17px]")}>Qo&apos;shish</button></Sheet> : null}
      {ask === "drop" && old ? <Ask title={`${old.name} o'chirilsinmi?`} text="Uni qaytarib bo'lmaydi." yes="O'chirish" act={() => { app.removeProduct(old.id); touch(); toast("success", "O'chirildi"); router.push("/kabinet/mahsulotlar"); }} close={() => setAsk("")} /> : null}
    </form>
  );
}
