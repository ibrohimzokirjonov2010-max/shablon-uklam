"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowDownToLine, ArrowUpFromLine, Boxes, ClipboardList, Coins, Download, History as HistoryIcon, PackageCheck, PackageX, Plus, Search, Warehouse } from "lucide-react";
import { downloadTable } from "@/lib/device";
import { cn } from "@/lib/cn";
import { goodsOf, MOVE_NAME, priceOf, productOfLine, short, type MoveKind } from "@/lib/atir";
import type { Product } from "@/lib/data/types";
import {
  Bottle, Card, Chips, clock, dateText, digits, field, Label, mainBtn, Modal, PageHead, Pager, Pill, SampleOffer, softBtn, somText, spaced, Stat, Title, useAtirData, useNow, type AtirApp,
} from "./atir-kit";

const DAY = 86_400_000;
const metaOf = (product: Product) => [short(product.concentration), product.volume || product.sizes[0]].filter(Boolean).join(" • ");
const lowOf = (product: Product) => product.stock > 0 && product.stock <= (product.minStock ?? 3);
type Filter = "" | "kam" | "tugagan";
type Row = { product: Product; store: number; online: number; days: number | null; need: number };

/** One stock for the shop and the site: what is on hand, how fast it sells in each place, and every change. */
export function AtirStock() {
  const app = useAtirData();
  const [tab, setTab] = useState<"qoldiq" | "tarix">("qoldiq");
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      <PageHead icon={Warehouse} title="Ombor" sub="Do'kon va sayt bitta qoldiqdan sotadi: kirim qiling, kam qolganini oldindan ko'ring." />
      <Chips label="Ombor bo'limlari" value={tab} set={setTab} items={[["qoldiq", "Qoldiq", Boxes], ["tarix", "Harakatlar tarixi", HistoryIcon]]} />
      {tab === "qoldiq" ? <Stock app={app} /> : <Moves app={app} />}
    </div>
  );
}

function Stock({ app }: { app: AtirApp }) {
  const now = useNow();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("");
  const [edit, setEdit] = useState<Product | null>(null);
  const [page, setPage] = useState(1);
  const goods = app.products;
  // Oxirgi 30 kunda nechta flakon ketgan: do'kondagi cheklar va onlayn buyurtmalar alohida.
  const rows = useMemo<Row[]>(() => {
    const from = now - 30 * DAY;
    const store = new Map<string, number>();
    const online = new Map<string, number>();
    for (const sale of app.data.sales) if (!sale.back && new Date(sale.at).getTime() >= from) for (const line of sale.lines) if (!line.ml) store.set(line.pid, (store.get(line.pid) ?? 0) + line.qty);
    for (const order of app.orders) if (order.status !== "bekor" && order.at && new Date(order.at).getTime() >= from) for (const item of goodsOf(order)) { const product = productOfLine(item, goods); if (product) online.set(product.id, (online.get(product.id) ?? 0) + item.qty); }
    return goods.map((product) => {
      const [inStore, inOnline] = [store.get(product.id) ?? 0, online.get(product.id) ?? 0];
      const perDay = (inStore + inOnline) / 30;
      // Taklif: 30 kunlik savdoga yoki minimal qoldiqning ikki barobariga yetadigan miqdor.
      const need = Math.max(0, Math.max(Math.ceil(perDay * 30), (product.minStock ?? 3) * 2) - product.stock);
      return { product, store: inStore, online: inOnline, days: perDay ? Math.floor(product.stock / perDay) : null, need };
    });
  }, [app.data.sales, app.orders, goods, now]);
  const low = rows.filter((row) => lowOf(row.product));
  const out = rows.filter((row) => row.product.stock <= 0 && !row.product.draft);
  const list = rows
    .filter((row) => (filter === "kam" ? lowOf(row.product) : filter === "tugagan" ? row.product.stock <= 0 : true) && `${row.product.name} ${row.product.brand ?? ""} ${row.product.sku}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (a.days ?? 9999) - (b.days ?? 9999) || a.product.stock - b.product.stock);
  const size = 10;
  const pages = Math.max(1, Math.ceil(list.length / size));
  const shown = list.slice((Math.min(page, pages) - 1) * size, Math.min(page, pages) * size);
  const bottles = goods.reduce((sum, product) => sum + Math.max(0, product.stock), 0);
  const worth = goods.reduce((sum, product) => sum + Math.max(0, product.stock) * priceOf(product), 0);
  const orderList = () => downloadTable("buyurtma-royxati.csv", [["Atir", "Hajm", "Kod", "Qoldiq", "Minimal", "30 kunda sotildi", "Taklif: buyurtma qilish"], ...[...low, ...out].filter((row) => row.need).map((row) => [row.product.name, metaOf(row.product), row.product.sku, row.product.stock, row.product.minStock ?? 3, row.store + row.online, row.need])]);
  const exportAll = () => downloadTable("ombor-qoldiq.csv", [["Atir", "Hajm", "Kod", "Qoldiq", "Minimal", "Narx (so'm)", "Do'konda sotildi (30 kun)", "Onlayn sotildi (30 kun)", "Necha kunga yetadi"], ...rows.map((row) => [row.product.name, metaOf(row.product), row.product.sku, row.product.stock, row.product.minStock ?? 3, priceOf(row.product), row.store, row.online, row.days ?? ""])]);
  return (
    <>
      {!goods.length ? <SampleOffer text="Omborda hali atir yo'q. Atir qo'shing yoki omborni namunada ko'ring." /> : null}
      <div className="grid grid-cols-4 gap-[14px] max-xl:grid-cols-2 max-md:gap-[10px]">
        <Stat icon={Boxes} label="Ombordagi flakonlar" value={`${spaced(bottles)} ta`} />
        <Stat icon={Coins} label="Qiymati (sotuv narxida)" value={somText(worth)} />
        <button type="button" onClick={() => { setFilter(filter === "kam" ? "" : "kam"); setPage(1); }} className="min-w-0 text-left"><Stat icon={AlertTriangle} label="Kam qolgan" value={`${low.length} ta`} tone="!bg-[#fff0e6] !text-[#e9732b]" className={cn("h-full", filter === "kam" && "ring-2 ring-[#e9732b]/40")} /></button>
        <button type="button" onClick={() => { setFilter(filter === "tugagan" ? "" : "tugagan"); setPage(1); }} className="min-w-0 text-left"><Stat icon={PackageX} label="Tugagan" value={`${out.length} ta`} tone="!bg-[#ffe5e9] !text-[#d3203f]" className={cn("h-full", filter === "tugagan" && "ring-2 ring-[#d3203f]/30")} /></button>
      </div>
      {low.length + out.length ? (
        <div className="flex flex-wrap items-center gap-[12px] rounded-[14px] border border-[#ffd9b8] bg-[#fff7ef] px-[16px] py-[11px] text-[15px]">
          <AlertTriangle className="size-[20px] shrink-0 text-[#e9732b]" />
          <span className="min-w-[220px] flex-1"><b>{low.length + out.length} ta atirni to&apos;ldirish kerak.</b> Ro&apos;yxatda har biriga qancha buyurtma qilish taklif qilingan.</span>
          <button type="button" onClick={orderList} className={cn(softBtn, "h-[40px] px-[14px] text-[14.5px]")}><ClipboardList className="size-[17px]" />Buyurtma ro&apos;yxati</button>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-[10px]">
        <label className="relative flex h-[50px] min-w-[240px] flex-1 items-center max-md:min-w-0"><Search className="pointer-events-none absolute left-[16px] size-[21px]" /><input type="search" aria-label="Qidirish" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Atir nomi, brendi yoki kodi..." className="h-full w-full rounded-[13px] border border-[#ebe2f3] bg-white pl-[48px] pr-3 text-[15.5px] outline-none placeholder:text-[#6f6880] focus:border-[#8a3db0]" /></label>
        <Chips label="Saralash" small value={filter} set={(value) => { setFilter(value); setPage(1); }} items={[["", "Hammasi"], ["kam", "Kam qolgan"], ["tugagan", "Tugagan"]]} className="max-md:w-full" />
        <button type="button" onClick={exportAll} disabled={!goods.length} className={cn(softBtn, "h-[50px] px-[16px] text-[15px] max-md:hidden")}><Download className="size-[18px]" />Excel</button>
      </div>
      <Card className="overflow-hidden max-md:border-0 max-md:bg-transparent max-md:shadow-none">
        <div className="grid grid-cols-[60px_minmax(200px,1.6fr)_120px_minmax(170px,1fr)_150px_210px] items-center gap-x-[12px] border-b border-[#f3edf8] bg-[#fbf7fe] px-[14px] py-[11px] text-[14.5px] font-semibold max-md:hidden"><span /><span>Atir</span><span>Qoldiq</span><span>30 kunda sotildi</span><span>Yetadi</span><span className="text-right">Amallar</span></div>
        {shown.map(({ product, store, online, days, need }) => {
          const empty = product.stock <= 0;
          const few = lowOf(product);
          return (
            <div key={product.id} className="grid grid-cols-[60px_minmax(200px,1.6fr)_120px_minmax(170px,1fr)_150px_210px] items-center gap-x-[12px] border-b border-[#f6f1fa] px-[14px] py-[9px] last:border-0 max-md:mb-[10px] max-md:grid-cols-[56px_minmax(0,1fr)_auto] max-md:gap-y-[6px] max-md:rounded-[16px] max-md:border max-md:border-[#f0e8f6] max-md:bg-white max-md:p-[12px]">
              <Bottle src={product.image} size={54} />
              <div className="min-w-0 leading-[1.3]"><Link href={`/kabinet/mahsulotlar?tahrir=${product.id}`} className="block truncate text-[16px] font-semibold hover:text-[#6b2190]">{product.name}</Link><span className="text-[14px] text-[#4f4860]">{metaOf(product)}{product.sku ? ` · ${product.sku}` : ""}</span></div>
              <div className="max-md:text-right"><b className={cn("text-[20px] font-bold tracking-[-0.02em]", empty ? "text-[#d3203f]" : few ? "text-[#e0461f]" : "text-ink")}>{product.stock}</b><span className="text-[14px] text-[#5f5870]"> ta</span><span className="block text-[12.5px] text-[#7d7590]">min. {product.minStock ?? 3}</span></div>
              <div className="flex flex-wrap gap-[6px] max-md:col-span-2 max-md:col-start-2"><Pill tone="purple" className="h-[26px] px-[9px] text-[13px]">Do&apos;kon: {store}</Pill><Pill tone="blue" className="h-[26px] px-[9px] text-[13px]">Onlayn: {online}</Pill></div>
              <span className="text-[14.5px] max-md:col-start-3 max-md:row-start-2 max-md:text-right">{empty ? <Pill tone="red">Tugagan</Pill> : days === null ? <span className="text-[#7d7590]">Sotuv yo&apos;q</span> : <span className={cn(days <= 7 ? "font-semibold text-[#e0461f]" : "text-[#3d3650]")}>~{days} kunga</span>}{need && (few || empty) ? <span className="block text-[12.5px] text-[#7d7590]">taklif: +{need} ta</span> : null}</span>
              <div className="flex justify-end gap-[8px] max-md:col-span-3 max-md:justify-stretch">
                <button type="button" onClick={() => setEdit(product)} className={cn(mainBtn, "h-[42px] px-[14px] text-[14.5px] max-md:flex-1")}><Plus className="size-[17px]" />Kirim / chiqim</button>
              </div>
            </div>
          );
        })}
        {!shown.length && goods.length ? <p className="px-6 py-14 text-center text-[16px] text-[#5f5870]">Bu bo&apos;yicha atir topilmadi.</p> : null}
        <Pager page={Math.min(page, pages)} pages={pages} set={setPage} total={<>Jami: <b>{list.length}</b> ta atir</>} />
      </Card>
      {edit ? <Change app={app} product={app.products.find((one) => one.id === edit.id) ?? edit} close={() => setEdit(null)} /> : null}
    </>
  );
}

const REASONS = ["Tester uchun ochildi", "Singan yoki shikastlangan", "Yetkazib beruvchiga qaytarildi", "Sovg'a qilindi"];

/** Brings bottles in, writes some off, or sets the counted number after a stock-take. */
function Change({ app, product, close }: { app: AtirApp; product: Product; close: () => void }) {
  const [mode, setMode] = useState<"kirim" | "chiqim" | "sanoq">("kirim");
  const [qty, setQty] = useState(mode === "kirim" ? 1 : 1);
  const [counted, setCounted] = useState(String(product.stock));
  const [cost, setCost] = useState("");
  const [note, setNote] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const delta = mode === "kirim" ? qty : mode === "chiqim" ? -Math.min(qty, product.stock) : digits(counted) - product.stock;
  const after = product.stock + delta;
  const save = () => {
    if (!delta) { close(); return; }
    const kind: MoveKind = delta > 0 ? "kirim" : "chiqim";
    const text = mode === "kirim" ? note.trim() : mode === "chiqim" ? [reason, note.trim()].filter(Boolean).join(". ") : `Sanoq: ${product.stock} → ${after}${note.trim() ? `. ${note.trim()}` : ""}`;
    app.shift([{ pid: product.id, qty: delta }], kind, { note: text || undefined, ...(mode === "kirim" && digits(cost) ? { cost: digits(cost) } : {}) });
    app.toast("success", `${product.name}: qoldiq ${after} ta`);
    close();
  };
  const stepper = (
    <span className="flex h-[52px] items-center rounded-[13px] border border-[#e6ddef] bg-white">
      <button type="button" aria-label="Kamaytirish" onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-full w-[52px] place-items-center text-[22px]">−</button>
      <input aria-label="Soni" inputMode="numeric" value={qty} onChange={(event) => setQty(Math.max(1, Math.min(9999, digits(event.target.value))))} className="w-0 flex-1 text-center text-[20px] font-semibold outline-none" />
      <button type="button" aria-label="Ko'paytirish" onClick={() => setQty(qty + 1)} className="grid h-full w-[52px] place-items-center text-[22px]">+</button>
    </span>
  );
  return (
    <Modal label="Qoldiqni o'zgartirish" close={close}>
      <div className="space-y-[14px] px-[22px] py-[18px]">
        <div className="flex items-center gap-[12px]"><Bottle src={product.image} size={56} /><div className="min-w-0 flex-1"><b className="block truncate text-[17px] font-semibold">{product.name}</b><span className="text-[14px] text-[#4f4860]">{metaOf(product)}</span></div><div className="text-right"><span className="block text-[13px] text-[#7d7590]">Hozir</span><b className="text-[20px]">{product.stock} ta</b></div></div>
        <Chips label="Amal" value={mode} set={(value) => { setMode(value); setQty(1); setCounted(String(product.stock)); }} items={[["kirim", "Kirim", ArrowDownToLine], ["chiqim", "Chiqim", ArrowUpFromLine], ["sanoq", "Sanoq", PackageCheck]]} className="[&>button]:flex-1" />
        {mode === "kirim" ? (
          <>
            <Label text="Nechta flakon keldi">{stepper}</Label>
            <div className="grid grid-cols-2 gap-[10px]">
              <Label text="Tannarx (1 dona)" hint="ixtiyoriy"><span className="relative flex items-center"><input className={cn(field, "pr-[46px]")} inputMode="numeric" value={cost} onChange={(event) => setCost(spaced(digits(event.target.value)) === "0" ? "" : spaced(digits(event.target.value)))} placeholder="0" /><span className="absolute right-[12px] text-[14px] text-[#5f5870]">so&apos;m</span></span></Label>
              <Label text="Kimdan" hint="ixtiyoriy"><input className={field} value={note} onChange={(event) => setNote(event.target.value.slice(0, 80))} placeholder="Yetkazib beruvchi" /></Label>
            </div>
          </>
        ) : mode === "chiqim" ? (
          <>
            <Label text="Nechta flakon chiqadi">{stepper}</Label>
            <div><span className="mb-[6px] block text-[14.5px] font-semibold">Sababi</span><div className="flex flex-wrap gap-[8px]">{REASONS.map((one) => <button key={one} type="button" aria-pressed={reason === one} onClick={() => setReason(one)} className={cn("h-[38px] rounded-full border px-[13px] text-[14px] font-medium", reason === one ? "border-transparent bg-[#6b2190] text-white" : "border-[#eee5f5] bg-white")}>{one}</button>)}</div></div>
            <Label text="Izoh" hint="ixtiyoriy"><input className={field} value={note} onChange={(event) => setNote(event.target.value.slice(0, 120))} /></Label>
            {qty > product.stock ? <p role="alert" className="rounded-[12px] bg-[#ffe5e9] px-[12px] py-[8px] text-[14px] text-[#d3203f]">Omborda {product.stock} ta bor, ko&apos;pi bilan shuncha chiqarish mumkin.</p> : null}
          </>
        ) : (
          <>
            <Label text="Sanab chiqilgan haqiqiy soni"><input className={cn(field, "h-[52px] text-center text-[20px] font-semibold")} inputMode="numeric" value={counted} onChange={(event) => setCounted(String(Math.min(9999, digits(event.target.value))))} /></Label>
            <Label text="Izoh" hint="ixtiyoriy"><input className={field} value={note} onChange={(event) => setNote(event.target.value.slice(0, 120))} /></Label>
          </>
        )}
        <div className="flex items-center justify-between rounded-[14px] bg-[#f6effc] px-[14px] py-[11px] text-[15.5px]"><span>Yangi qoldiq</span><b className="text-[20px]">{product.stock} → <span className={cn(delta > 0 ? "text-[#1d8a3a]" : delta < 0 ? "text-[#d3203f]" : "")}>{after} ta</span></b></div>
        <p className="text-[13.5px] text-[#5f5870]">Qoldiq do&apos;kon kassasi va sayt uchun bitta.{app.online ? <> Saytda ham yangilanishi uchun pastdagi &quot;Saytga chiqarish&quot; tugmasini bosing.</> : null}</p>
        <button type="button" onClick={save} disabled={!delta} className={cn(mainBtn, "h-[54px] w-full text-[17px]")}>Saqlash</button>
      </div>
    </Modal>
  );
}

const KINDS: [MoveKind | "", string][] = [["", "Hammasi"], ["kirim", "Kirim"], ["sotuv", "Do'kon"], ["onlayn", "Onlayn"], ["chiqim", "Chiqim"], ["qaytish", "Qaytish"]];
const TONE: Record<MoveKind, "green" | "purple" | "blue" | "orange" | "gray"> = { kirim: "green", sotuv: "purple", onlayn: "blue", chiqim: "orange", qaytish: "gray" };

function Moves({ app }: { app: AtirApp }) {
  const [kind, setKind] = useState<MoveKind | "">("");
  const [page, setPage] = useState(1);
  const list = app.data.moves.filter((move) => !kind || move.kind === kind);
  const size = 15;
  const pages = Math.max(1, Math.ceil(list.length / size));
  const shown = list.slice((Math.min(page, pages) - 1) * size, Math.min(page, pages) * size);
  const nameOf = (pid: string) => app.products.find((product) => product.id === pid);
  const exportAll = () => downloadTable("ombor-harakatlari.csv", [["Sana", "Vaqt", "Atir", "Amal", "Soni", "Tannarx", "Izoh", "Kim"], ...list.map((move) => { const product = nameOf(move.pid); return [dateText(move.at), clock(move.at), product ? `${product.name} ${metaOf(product)}` : "O'chirilgan atir", MOVE_NAME[move.kind], move.qty, move.cost ?? "", move.note ?? "", move.who ?? ""]; })]);
  return (
    <>
      <div className="flex flex-wrap items-center gap-[10px]">
        <Chips label="Amal turi" small value={kind} set={(value) => { setKind(value); setPage(1); }} items={KINDS} className="min-w-0 flex-1" />
        <button type="button" onClick={exportAll} disabled={!list.length} className={cn(softBtn, "h-[44px] px-[16px] text-[15px]")}><Download className="size-[18px]" />Excel</button>
      </div>
      <Card className="overflow-hidden max-md:border-0 max-md:bg-transparent max-md:shadow-none">
        <Title icon={HistoryIcon} title="Har bir o'zgarish" sub="Kassa, onlayn buyurtma, kirim va chiqim — qoldiq nima uchun o'zgargani shu yerda." className="px-[16px] pt-[14px] max-md:px-0" />
        <div className="mt-[10px] grid grid-cols-[130px_minmax(0,1.4fr)_170px_90px_minmax(0,1fr)] items-center gap-x-[12px] border-y border-[#f3edf8] bg-[#fbf7fe] px-[16px] py-[10px] text-[14.5px] font-semibold max-md:hidden"><span>Sana</span><span>Atir</span><span>Amal</span><span className="text-right">Soni</span><span>Izoh</span></div>
        {shown.map((move) => {
          const product = nameOf(move.pid);
          return (
            <div key={move.id} className="grid grid-cols-[130px_minmax(0,1.4fr)_170px_90px_minmax(0,1fr)] items-center gap-x-[12px] border-b border-[#f6f1fa] px-[16px] py-[9px] text-[14.5px] last:border-0 max-md:mb-[8px] max-md:grid-cols-[minmax(0,1fr)_auto] max-md:gap-y-[4px] max-md:rounded-[14px] max-md:border max-md:border-[#f0e8f6] max-md:bg-white max-md:p-[12px]">
              <span className="text-[#4f4860] max-md:order-2 max-md:text-right max-md:text-[13px]">{dateText(move.at, false)}, {clock(move.at)}</span>
              <span className="flex min-w-0 items-center gap-[10px] max-md:order-1"><Bottle src={product?.image} size={36} /><span className="min-w-0 truncate font-medium">{product ? `${product.name} · ${product.volume ?? ""}` : "O'chirilgan atir"}</span></span>
              <span className="max-md:order-3"><Pill tone={TONE[move.kind]} className="h-[26px] px-[9px] text-[13px]">{MOVE_NAME[move.kind]}</Pill></span>
              <b className={cn("text-right text-[16px] max-md:order-4", move.qty > 0 ? "text-[#1d8a3a]" : "text-[#d3203f]")}>{move.qty > 0 ? `+${move.qty}` : move.qty}</b>
              <span className="truncate text-[#4f4860] max-md:order-5 max-md:col-span-2">{[move.note, move.cost ? `tannarx ${somText(move.cost)}` : "", move.who].filter(Boolean).join(" · ") || "—"}</span>
            </div>
          );
        })}
        {!shown.length ? <p className="px-6 py-14 text-center text-[16px] text-[#5f5870]">Hali o&apos;zgarish yo&apos;q. Kassada sotuv, kirim yoki onlayn buyurtma tasdiqlanganda shu yerda ko&apos;rinadi.</p> : null}
        <Pager page={Math.min(page, pages)} pages={pages} set={setPage} total={<>Jami: <b>{list.length}</b> ta yozuv</>} />
      </Card>
    </>
  );
}
