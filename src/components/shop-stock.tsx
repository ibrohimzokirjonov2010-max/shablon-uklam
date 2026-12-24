"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUp, Boxes, CircleCheck, FolderOpen, History, Minus, PackageX, Plus, TriangleAlert, Warehouse } from "lucide-react";
import { Card, Empty, Field, Find, Head, LEVEL, Pages, Photo, Pick, Pill, Sheet, Stat, Stats, Sum, Tabs, Title, box, card, lineBtn, mainBtn, muted, softBtn } from "./shop-kit";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/data/types";
import { money } from "@/lib/format";
import { levelOf, lowOf, useShopData, variantName, whenText, type Move, type ShopData } from "@/lib/shop-panel";

type Row = { key: string; product: Product; index: number; name: string; sku: string; stock: number };
const rowsOf = (product: Product): Row[] => (product.variants?.length ? product.variants.map((one, index) => ({ key: `${product.id}-${index}`, product, index, name: variantName(one), sku: one.sku, stock: one.stock })) : [{ key: product.id, product, index: -1, name: "", sku: product.sku, stock: product.stock }]);
const SIZE = 12;
/** A size runs out sooner than the whole product, so it warns at its own share. */
const lowRow = (row: Row) => (row.index < 0 ? lowOf(row.product) : Math.max(1, Math.ceil(lowOf(row.product) / 2)));

function Moves({ list }: { list: Move[] }) {
  return <ul className="divide-y divide-[#EDE8F7]">{list.map((move) => <li key={move.id} className="flex items-center gap-3 py-2.5"><span className={cn("grid size-11 shrink-0 place-items-center rounded-[13px]", move.qty > 0 ? "bg-[#DDF6DF] text-[#0B6A1C]" : "bg-[#FFE1E3] text-[#B5121F]")}>{move.qty > 0 ? <ArrowUp className="size-6" /> : <ArrowDown className="size-6" />}</span><span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[16px]">{move.name}{move.variant ? `, ${move.variant}` : ""}</b><span className={cn("block truncate text-[14px]", muted)}>{move.why}, {whenText(move.at)}</span></span><Pill tone={move.qty > 0 ? "green" : "red"}>{move.qty > 0 ? "+" : "−"}{Math.abs(move.qty)} ta</Pill></li>)}</ul>;
}

export function ShopStock() {
  const app = useShopData();
  const params = useSearchParams();
  const { products, style, kept } = app;
  const [view, setView] = useState<"variant" | "mahsulot">("variant");
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState(params.get("holat") === "kam" ? "kam+" : "");
  const [page, setPage] = useState(1);
  const [act, setAct] = useState<{ sign: 1 | -1; row?: Row } | null>(null);
  const [past, setPast] = useState(false);
  const goods = products.filter((product) => !product.draft);
  const all = goods.flatMap(rowsOf);
  const list: Row[] = view === "variant" ? all : goods.map((product) => ({ key: product.id, product, index: -1, name: product.variants?.length ? `${product.variants.length} ta variant` : "", sku: product.sku, stock: product.stock }));
  const of = (row: Row) => levelOf(row.stock, lowRow(row));
  const cats = [...new Set(goods.map((product) => product.category))];
  const shown = list.filter((row) => (!category || row.product.category === category) && (!level || (level === "kam+" ? of(row) !== "bor" : of(row) === level)) && `${row.product.name} ${row.name} ${row.sku}`.toLowerCase().includes(text.trim().toLowerCase()));
  const at = Math.min(page, Math.max(1, Math.ceil(shown.length / SIZE)));
  const rows = shown.slice((at - 1) * SIZE, at * SIZE);
  const reset = <T,>(set: (value: T) => void) => (value: T) => { set(value); setPage(1); };
  const pick = (next: string) => reset(setLevel)(level === next ? "" : next);
  const can = (row: Row) => row.index >= 0 || !row.product.variants?.length;
  const step = (row: Row, sign: 1 | -1) => (can(row) ? setAct({ sign, row }) : setAct({ sign, row: rowsOf(row.product)[0] }));
  const buttons = (row: Row) => <span className="flex gap-2"><button type="button" onClick={() => step(row, 1)} aria-label={`${row.product.name} ${row.name}: kirim`} className={cn(lineBtn, "h-11 flex-1 px-3 text-[15px]")}><Plus className="size-[18px]" />Kirim</button><button type="button" disabled={!row.stock} onClick={() => step(row, -1)} aria-label={`${row.product.name} ${row.name}: chiqim`} className={cn(softBtn, "h-11 flex-1 px-3 text-[15px]")}><Minus className="size-[18px]" />Chiqim</button></span>;
  return (
    <>
      <Head title="Ombor">
        <button type="button" onClick={() => setPast(true)} className={cn(softBtn, "h-[48px] px-4 text-[15.5px] xl:hidden")}><History className="size-5" /><span className="max-md:sr-only">Tarix</span></button>
        <button type="button" disabled={!goods.length} onClick={() => setAct({ sign: -1 })} className={cn(lineBtn, "h-[48px] px-4 text-[15.5px]")}><Minus className="size-5" /><span className="max-md:sr-only">Chiqim</span></button>
        <button type="button" disabled={!goods.length} onClick={() => setAct({ sign: 1 })} className={cn(mainBtn, "h-[48px] px-5 text-[15.5px]")}><Plus className="size-5" />Kirim</button>
      </Head>
      <Stats>
        <Stat icon={Boxes} label="Jami qoldiq" value={`${all.reduce((sum, row) => sum + row.stock, 0).toLocaleString("ru-RU")} ta`} on={!level} onClick={() => reset(setLevel)("")} />
        <Stat icon={CircleCheck} tone="green" label="Mavjud variantlar" value={`${all.filter((row) => row.stock > 0).length} ta`} on={level === "bor"} onClick={() => pick("bor")} />
        <Stat icon={TriangleAlert} tone="amber" label="Kam qolganlar" value={`${all.filter((row) => of(row) === "kam").length} ta`} on={level === "kam"} onClick={() => pick("kam")} />
        <Stat icon={PackageX} tone="red" label="Tugaganlar" value={`${all.filter((row) => of(row) === "yoq").length} ta`} on={level === "yoq"} onClick={() => pick("yoq")} />
      </Stats>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1fr)_290px]">
        <Card className="max-md:!border-0 max-md:!bg-transparent max-md:!shadow-none">
          <div className="max-md:-mx-4"><Tabs label="Ko'rinish" value={view} set={reset(setView)} items={[["variant", "Variantlar bo'yicha"], ["mahsulot", "Mahsulotlar bo'yicha"]]} /></div>
          <div className="grid grid-cols-2 gap-2.5 py-3 md:flex md:p-4"><Find value={text} set={reset(setText)} hint="Mahsulot yoki kodi" className="col-span-2 md:flex-1" /><Pick label="Bo'lim" icon={FolderOpen} value={category} set={reset(setCategory)} options={[["", "Barcha bo'lim"], ...cats.map((one) => [one, one] as const)]} className="md:w-[190px]" /><Pick label="Holat" icon={Warehouse} value={level} set={reset(setLevel)} options={[["", "Barcha holat"], ["bor", "Mavjud"], ["kam", "Kam qoldi"], ["yoq", "Tugagan"], ["kam+", "Kam va tugagan"]]} className="md:w-[185px]" /></div>
          {rows.length ? (
            <>
              <table className="hidden w-full text-left text-[15.5px] min-[1400px]:table">
                <thead><tr className="bg-[#F3F0FB] text-[14.5px] font-bold text-[#3B3463] [&>th]:h-[44px] [&>th]:px-3"><th className="!pl-5">Mahsulot</th><th>Narxi</th><th>Qoldiq</th><th>Holat</th><th className="!pr-5 text-right">Amallar</th></tr></thead>
                <tbody>{rows.map((row) => <tr key={row.key} className="border-t border-[#EDE8F7] [&>td]:px-3 [&>td]:py-2"><td className="!pl-5"><span className="flex items-center gap-3"><Photo src={row.product.image} size={46} /><span className="min-w-0 leading-tight"><b className="block max-w-[210px] truncate text-[16px]">{row.product.name}</b><span className={cn("block max-w-[210px] truncate text-[14px]", muted)}>{[row.name || row.product.category, row.sku].filter(Boolean).join(", ")}</span></span></span></td><td className="whitespace-nowrap font-bold tabular-nums">{row.product.price ? money(row.product.salePrice || row.product.price, style.currency) : "—"}</td><td><b className="whitespace-nowrap text-[16.5px] tabular-nums">{row.stock} ta</b></td><td><Pill tone={LEVEL[of(row)][1]}>{LEVEL[of(row)][0]}</Pill></td><td className="!pr-5"><span className="flex justify-end">{buttons(row)}</span></td></tr>)}</tbody>
              </table>
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2 md:p-4 md:pt-0 min-[1400px]:hidden">{rows.map((row) => <li key={row.key} className={cn(card, "p-3")}><div className="flex items-center gap-3"><Photo src={row.product.image} size={62} /><span className="min-w-0 flex-1 leading-tight"><b className="line-clamp-2 text-[16.5px]">{row.product.name}</b><span className={cn("block truncate text-[14.5px]", muted)}>{[row.name, row.product.category].filter(Boolean).join(", ")}</span></span><span className="text-right"><b className="block text-[19px] font-black tabular-nums tracking-[-0.03em]">{row.stock} ta</b><Pill tone={LEVEL[of(row)][1]}>{LEVEL[of(row)][0]}</Pill></span></div><div className="mt-3">{buttons(row)}</div></li>)}</ul>
              <div className="border-[#EDE8F7] md:border-t"><Pages page={at} set={setPage} total={shown.length} size={SIZE} word={view === "variant" ? "variant" : "mahsulot"} /></div>
            </>
          ) : goods.length ? <Empty icon={Warehouse} title={level === "kam+" || level === "kam" ? "Kam qolgan mahsulot yo'q" : "Hech narsa topilmadi"} text="Boshqa holat yoki bo'limni tanlang." /> : <Empty icon={Warehouse} title="Ombor bo'sh" text="Avval mahsulot qo'shing, keyin sonini shu yerda yuritasiz." />}
        </Card>
        <Card className="p-5 max-xl:hidden"><Title side={kept.moves.length > 7 ? <button type="button" onClick={() => setPast(true)} className="min-h-11 text-[15px] font-bold text-[#5A0BCB] hover:underline">Hammasi</button> : null}>Ombor tarixi</Title>{kept.moves.length ? <Moves list={kept.moves.slice(0, 7)} /> : <p className={cn("mt-3 text-[15.5px] leading-snug", muted)}>Kirim va chiqimlar shu yerda yoziladi. Buyurtma tasdiqlansa, mahsulot ombordan o&apos;zi ayriladi.</p>}</Card>
      </div>
      {past ? <Sheet title="Ombor tarixi" close={() => setPast(false)}>{kept.moves.length ? <Moves list={kept.moves.slice(0, 100)} /> : <p className={cn("py-6 text-[16px]", muted)}>Hali kirim-chiqim bo&apos;lmagan.</p>}</Sheet> : null}
      {act ? <Change key={act.row?.key} app={app} sign={act.sign} row={act.row} close={() => setAct(null)} /> : null}
    </>
  );
}

const WHY = { 1: ["Yangi tovar keldi", "Mijoz qaytardi", "Sanab chiqdim"], [-1]: ["Do'konda sotildi", "Yaroqsiz", "Sanab chiqdim"] } as Record<number, string[]>;
function Change({ app, sign, row, close }: { app: ShopData; sign: 1 | -1; row?: Row; close: () => void }) {
  const goods = app.products.filter((product) => !product.draft);
  const [id, setId] = useState(row?.product.id ?? goods[0]?.id ?? "");
  const [index, setIndex] = useState(row?.index ?? 0);
  const [qty, setQty] = useState(1);
  const [why, setWhy] = useState(WHY[sign][0]);
  const product = goods.find((one) => one.id === id);
  if (!product) return null;
  const at = product.variants?.length ? Math.min(Math.max(0, index), product.variants.length - 1) : -1;
  const have = at >= 0 ? product.variants![at].stock : product.stock;
  const most = sign < 0 ? have : 99_999;
  const real = Math.min(qty, most);
  const save = () => {
    if (app.sample) { app.toast("error", "Namuna yoqilgan. Omborni o'zgartirish uchun namunani o'chiring."); return; }
    const done = app.setStock(product, at, sign * real, why);
    app.toast(done ? "success" : "error", done ? `${product.name}: ${done > 0 ? "+" : "−"}${Math.abs(done)} ta` : "O'zgarmadi");
    close();
  };
  return (
    <Sheet title={sign > 0 ? "Kirim qo'shish" : "Chiqim qo'shish"} close={close}>
      <form onSubmit={(event) => { event.preventDefault(); save(); }} className="grid gap-4">
        <div className="flex items-center gap-3 rounded-[14px] bg-[#F3F0FB] p-3"><Photo src={product.image} size={56} /><span className="leading-tight"><b className="block text-[17px]">{product.name}</b><span className={cn("text-[15px]", muted)}>Hozir {have} ta{at >= 0 ? `, ${variantName(product.variants![at])}` : ""}</span></span></div>
        {row ? null : <Field label="Mahsulot"><Pick label="Mahsulot" value={id} set={(value) => { setId(value); setIndex(0); }} options={goods.map((one) => [one.id, one.name] as const)} /></Field>}
        {product.variants?.length ? <Field label="Variant"><Pick label="Variant" value={String(at)} set={(value) => setIndex(Number(value))} options={product.variants.map((one, order) => [String(order), `${variantName(one)}, ${one.stock} ta`] as const)} /></Field> : null}
        <Field label="Soni"><span className="flex gap-2.5"><button type="button" aria-label="Kamaytirish" onClick={() => setQty(Math.max(1, real - 1))} className={cn(softBtn, "size-[52px]")}><Minus className="size-5" /></button><Sum label="Soni" unit="ta" value={real} set={setQty} className="flex-1 [&>input]:!h-[52px] [&>input]:text-center [&>input]:text-[20px]" /><button type="button" aria-label="Ko'paytirish" onClick={() => setQty(Math.min(most, real + 1))} className={cn(softBtn, "size-[52px]")}><Plus className="size-5" /></button></span></Field>
        <Field label="Sababi"><input value={why} maxLength={60} onChange={(event) => setWhy(event.target.value)} className={cn(box, "h-12")} /></Field>
        <div className="-mt-2 flex flex-wrap gap-2">{WHY[sign].map((one) => <button key={one} type="button" aria-pressed={why === one} onClick={() => setWhy(one)} className={cn("min-h-11 rounded-[11px] border px-3.5 text-[15px] font-semibold", why === one ? "border-[#6A11E8] bg-[#EDE2FF] text-[#4A08A8]" : "border-[#DAD3EC]")}>{one}</button>)}</div>
        <button type="submit" disabled={!real} className={cn(mainBtn, "h-[54px] text-[17px]")}>{sign > 0 ? "Kirim" : "Chiqim"}: keyin {have + sign * real} ta bo&apos;ladi</button>
      </form>
    </Sheet>
  );
}
