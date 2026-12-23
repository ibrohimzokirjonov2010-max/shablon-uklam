"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Banknote, CalendarDays, ChevronDown, Coins, Droplet, Download, Minus, Plus, Printer, Receipt, RotateCcw, ScanBarcode, Search, ShoppingBag, Store, Trash2, UserRound, Wallet, X,
} from "lucide-react";
import { downloadTable } from "@/lib/device";
import { useSite } from "@/lib/own";
import { cn } from "@/lib/cn";
import { CATEGORIES, COUNTER_PAY, ML_STEPS, PAY_NAME, priceOf, saleNumber, short, type Sale, type SaleLine } from "@/lib/atir";
import type { PaymentMethod, Product } from "@/lib/data/types";
import {
  Bottle, Card, Chips, clock, dateText, digits, Face, field, IconTile, Label, mainBtn, Modal, PageHead, PayLogo, Pill, SampleOffer, softBtn, somText, spaced, Stat, Title, useAtirData, type AtirApp,
} from "./atir-kit";

/** A line in the basket: a whole bottle, or a decant of some millilitres. */
type Line = SaleLine & { key: string };
const keyOf = (product: Product, ml?: number) => (ml ? `${product.id}:${ml}` : product.id);
const metaOf = (product: Product) => [short(product.concentration), product.volume || product.sizes[0]].filter(Boolean).join(" • ");
const dayKey = (iso: string) => { const date = new Date(iso); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; };
const todayKey = () => dayKey(new Date().toISOString());
/** The phone as the shop stores it: "+998 90 123 45 67". */
const phoneText = (raw: string) => { const d = raw.replace(/\D/g, "").replace(/^998/, "").slice(0, 9); return d ? `+998 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`.trim() : ""; };

/** The shop's counter: sell a perfume in a few taps, take the money, print the receipt; and the day's takings. */
export function AtirKassa() {
  const params = useSearchParams();
  const app = useAtirData();
  const opened = params.get("chek");
  const [tab, setTab] = useState<"sotuv" | "tarix">(opened ? "tarix" : "sotuv");
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      <PageHead icon={Store} title="Kassa" sub="Do'kondagi savdo: atirni tanlang, to'lovni oling, chek bering. Qoldiq sayt bilan bitta." />
      <Chips label="Kassa bo'limlari" value={tab} set={setTab} items={[["sotuv", "Yangi sotuv", ShoppingBag], ["tarix", "Sotuvlar va kassa hisobi", Receipt]]} />
      {tab === "sotuv" ? <Counter app={app} /> : <History app={app} opened={opened} />}
    </div>
  );
}

// ---- Yangi sotuv ----

function Counter({ app }: { app: AtirApp }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [pour, setPour] = useState<Product | null>(null);
  const [sheet, setSheet] = useState(false);
  const [done, setDone] = useState<Sale | null>(null);
  const search = useRef<HTMLInputElement>(null);
  const goods = app.products;
  const categories = [...new Set([...CATEGORIES, ...goods.map((one) => one.category).filter(Boolean)])].filter((one) => goods.some((product) => product.category === one));
  const found = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return goods
      .filter((product) => (!category || product.category === category) && words.every((word) => `${product.name} ${product.brand ?? ""} ${product.sku} ${product.volume ?? ""}`.toLowerCase().includes(word)))
      .sort((a, b) => Number(b.stock > 0) - Number(a.stock > 0) || a.name.localeCompare(b.name));
  }, [goods, category, query]);
  const inCart = (product: Product) => lines.filter((line) => line.pid === product.id && !line.ml).reduce((sum, line) => sum + line.qty, 0);
  const add = (product: Product, ml?: number) => {
    if (!ml && inCart(product) >= product.stock) { app.toast("error", product.stock ? `Omborda faqat ${product.stock} ta ${product.name} bor` : `${product.name} omborda tugagan`); return; }
    const key = keyOf(product, ml);
    setLines((now) => (now.some((line) => line.key === key)
      ? now.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line))
      : [...now, { key, pid: product.id, name: product.name, image: product.image, qty: 1, ...(ml ? { ml, meta: `Razliv • ${ml} ml`, price: (product.mlPrice ?? 0) * ml } : { meta: metaOf(product), price: priceOf(product) }) }]));
  };
  // Shtrix-kod skaneri kodni yozib Enter bosadi: aniq kod yoki yagona natija savatga tushadi.
  const enter = () => {
    const code = query.trim().toLowerCase();
    if (!code) return;
    const exact = goods.find((product) => product.sku && product.sku.toLowerCase() === code);
    const one = exact ?? (found.length === 1 ? found[0] : undefined);
    if (one) { add(one); setQuery(""); }
  };
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const sum = lines.reduce((total, line) => total + line.price * line.qty, 0);
  const finish = (sale: Sale) => { setDone(sale); setLines([]); setSheet(false); setQuery(""); };
  return (
    <>
      {!goods.length ? <SampleOffer text="Kassada sotish uchun avval atir qo'shing yoki kassani namunada ko'ring." /> : null}
      <div className="grid grid-cols-[minmax(0,1fr)_440px] items-start gap-[16px] max-xl:grid-cols-[minmax(0,1fr)_380px] max-lg:grid-cols-1">
        <div className="min-w-0 space-y-[12px] max-md:pb-[80px]">
          <div className="flex gap-[10px]">
            <label className="relative flex h-[54px] min-w-0 flex-1 items-center">
              <Search className="pointer-events-none absolute left-[16px] size-[21px]" />
              <input ref={search} type="search" autoFocus aria-label="Atir qidirish yoki kodini skanerlash" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); enter(); } }} placeholder="Atir nomi, brendi yoki kodi..." className="h-full w-full rounded-[14px] border border-[#ebe2f3] bg-white pl-[48px] pr-[50px] text-[16px] shadow-[0_4px_14px_rgba(90,40,130,.05)] outline-none placeholder:text-[#6f6880] focus:border-[#8a3db0]" />
              <ScanBarcode aria-hidden className="pointer-events-none absolute right-[16px] size-[22px] text-[#9b7bb3]" />
            </label>
          </div>
          {categories.length > 1 ? <Chips label="Kategoriya" small value={category} set={setCategory} items={[["", "Hammasi"], ...categories.map((one) => [one, one] as [string, string])]} /> : null}
          <div className="grid grid-cols-4 gap-[12px] max-2xl:grid-cols-3 max-md:grid-cols-2 max-md:gap-[10px]">
            {found.map((product) => <Tile key={product.id} product={product} left={product.stock - inCart(product)} add={() => add(product)} pour={() => setPour(product)} />)}
          </div>
          {goods.length && !found.length ? <Card className="px-6 py-12 text-center text-[16px] text-[#5f5870]">Bu bo&apos;yicha atir topilmadi. <button type="button" onClick={() => { setQuery(""); setCategory(""); search.current?.focus(); }} className="font-semibold text-[#6b2190]">Qidiruvni tozalash</button></Card> : null}
        </div>
        <div className="sticky top-[16px] max-lg:static max-md:hidden">
          <Basket app={app} lines={lines} setLines={setLines} done={finish} />
        </div>
      </div>
      {count ? (
        <button type="button" onClick={() => setSheet(true)} className={cn(mainBtn, "fixed inset-x-[14px] bottom-[88px] z-30 h-[58px] justify-between px-[18px] text-[17px] md:hidden")}>
          <span className="flex items-center gap-[10px]"><ShoppingBag className="size-[22px]" />Savat · {count} ta</span><span>{somText(sum)}</span>
        </button>
      ) : null}
      {sheet ? (
        <div role="dialog" aria-modal="true" aria-label="Savat" className="fixed inset-0 z-[60] overflow-y-auto bg-[#fbf8fd] px-[14px] pb-[30px] pt-[12px] md:hidden">
          <div className="mb-[10px] flex items-center gap-[10px]"><button type="button" aria-label="Orqaga" onClick={() => setSheet(false)} className="grid size-[48px] place-items-center rounded-[14px] bg-white shadow-[0_4px_14px_rgba(90,40,130,.08)]"><ChevronDown className="size-[24px] rotate-90" /></button><h1 className="flex-1 text-center text-[21px] font-bold tracking-[-0.03em]">To&apos;lov</h1><span className="size-[48px]" /></div>
          <Basket app={app} lines={lines} setLines={setLines} done={finish} />
        </div>
      ) : null}
      {pour ? <Pour product={pour} close={() => setPour(null)} add={(ml) => { add(pour, ml); setPour(null); }} /> : null}
      {done ? <ReceiptModal sale={done} close={() => { setDone(null); search.current?.focus(); }} again /> : null}
    </>
  );
}

function Tile({ product, left, add, pour }: { product: Product; left: number; add: () => void; pour: () => void }) {
  const out = left <= 0;
  const few = !out && left <= (product.minStock ?? 3);
  const price = priceOf(product);
  return (
    <Card className={cn("flex flex-col overflow-hidden p-[10px] transition-shadow", out ? "opacity-60" : "hover:shadow-[0_10px_28px_rgba(90,40,130,.13)]")}>
      <button type="button" onClick={add} disabled={out} aria-label={`${product.name} ${metaOf(product)} savatga`} className="relative block w-full text-left disabled:cursor-not-allowed">
        <Bottle src={product.image} size={0} className="aspect-[1.1] !h-auto !w-full rounded-[13px]" />
        <span className="absolute left-[8px] top-[8px]">{out ? <Pill tone="gray">Tugagan</Pill> : few ? <Pill tone="orange">{left} ta qoldi</Pill> : <Pill tone="green" className="bg-white/90">{left} ta</Pill>}</span>
        <b className="mt-[9px] block truncate text-[15.5px] font-semibold">{product.name}</b>
        <span className="block truncate text-[13.5px] text-[#4f4860]">{metaOf(product)}</span>
        <span className="mt-[4px] flex flex-wrap items-baseline gap-x-[8px]"><b className="text-[16.5px] font-bold text-[#6b2190]">{somText(price)}</b>{price < product.price ? <s className="text-[13px] text-[#9b93a8]">{spaced(product.price)}</s> : null}</span>
      </button>
      <div className="mt-[10px] flex gap-[8px]">
        <button type="button" onClick={add} disabled={out} className={cn(mainBtn, "h-[42px] flex-1 text-[15px]")}><Plus className="size-[18px]" />Flakon</button>
        {product.mlPrice ? <button type="button" onClick={pour} aria-label={`${product.name} razliv`} className={cn(softBtn, "h-[42px] px-[12px] text-[15px]")}><Droplet className="size-[17px] text-[#7a2a9b]" />Razliv</button> : null}
      </div>
    </Card>
  );
}

/** Picks how many millilitres to pour; the price follows the shop's price per ml. */
function Pour({ product, close, add }: { product: Product; close: () => void; add: (ml: number) => void }) {
  const [ml, setMl] = useState(10);
  const each = product.mlPrice ?? 0;
  return (
    <Modal label="Razliv sotish" close={close}>
      <div className="space-y-[16px] px-[22px] py-[18px]">
        <div className="flex items-center gap-[12px]"><Bottle src={product.image} size={58} /><div className="min-w-0"><b className="block truncate text-[17px] font-semibold">{product.name}</b><span className="text-[14px] text-[#4f4860]">1 ml — {somText(each)}</span></div></div>
        <div className="grid grid-cols-3 gap-[8px]">{ML_STEPS.map((step) => <button key={step} type="button" aria-pressed={ml === step} onClick={() => setMl(step)} className={cn("h-[52px] rounded-[13px] border text-[17px] font-semibold", ml === step ? "border-transparent bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white" : "border-[#eee5f5] bg-white hover:bg-[#faf6fd]")}>{step} ml</button>)}</div>
        <Label text="Boshqa miqdor" hint="(ml)"><input className={field} inputMode="numeric" value={ml || ""} onChange={(event) => setMl(Math.min(200, digits(event.target.value)))} /></Label>
        <p className="rounded-[12px] bg-[#f6effc] px-[14px] py-[10px] text-[14px] text-[#4f4860]">Razliv tester flakondan quyiladi, shuning uchun ombordagi flakonlar soni o&apos;zgarmaydi.</p>
        <button type="button" disabled={!ml} onClick={() => add(ml)} className={cn(mainBtn, "h-[54px] w-full text-[17px]")}>Savatga qo&apos;shish · {somText(each * ml)}</button>
      </div>
    </Modal>
  );
}

function Basket({ app, lines, setLines, done }: { app: AtirApp; lines: Line[]; setLines: React.Dispatch<React.SetStateAction<Line[]>>; done: (sale: Sale) => void }) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [offKind, setOffKind] = useState<"%" | "so'm">("%");
  const [offValue, setOffValue] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("naqd");
  const [cash, setCash] = useState("");
  const [seller, setSeller] = useState(() => app.data.sellers[0] ?? "");
  const full = phoneText(phone);
  const match = (text: string) => (text.length === 17 ? app.people.find((one) => one.phone.replace(/\s/g, "") === text.replace(/\s/g, "")) : undefined);
  const person = match(full);
  const personal = person?.card.discount ?? 0;
  // Mijozning shaxsiy chegirmasi raqam yozilganda o'zi qo'yiladi; kassir uni o'zgartira oladi.
  const typePhone = (raw: string) => {
    const text = phoneText(raw);
    setPhone(text);
    const found = match(text);
    if (found?.card.discount && !match(full)) { setOffKind("%"); setOffValue(String(found.card.discount)); }
  };
  const sum = lines.reduce((total, line) => total + line.price * line.qty, 0);
  const off = Math.min(sum, offKind === "%" ? Math.round((sum * Math.min(100, digits(offValue))) / 100 / 1000) * 1000 : digits(offValue));
  const total = sum - off;
  const given = digits(cash);
  const change = payment === "naqd" && given ? given - total : 0;
  const short_ = payment === "naqd" && given > 0 && given < total;
  const qty = (key: string, step: number) => setLines((now) => now.flatMap((line) => {
    if (line.key !== key) return [line];
    const next = line.qty + step;
    if (step > 0 && !line.ml) {
      const product = app.products.find((one) => one.id === line.pid);
      const taken = now.filter((one) => one.pid === line.pid && !one.ml).reduce((all, one) => all + one.qty, 0);
      if (product && taken >= product.stock) { app.toast("error", `Omborda faqat ${product.stock} ta bor`); return [line]; }
    }
    return next > 0 ? [{ ...line, qty: next }] : [];
  }));
  const newSeller = () => {
    const typed = window.prompt("Sotuvchining ismi")?.trim().slice(0, 40);
    if (!typed) return;
    app.write((now) => ({ ...now, sellers: now.sellers.includes(typed) ? now.sellers : [...now.sellers, typed] }));
    setSeller(typed);
  };
  const sell = () => {
    if (!lines.length || short_) return;
    if (full && full.length !== 17) { app.toast("error", "Telefon raqamini to'liq yozing yoki bo'sh qoldiring"); return; }
    const sale = app.sell({
      at: new Date().toISOString(), lines: lines.map((line) => ({ pid: line.pid, name: line.name, meta: line.meta, image: line.image, qty: line.qty, price: line.price, ...(line.ml ? { ml: line.ml } : {}) })), sum, off, total, payment, seller: seller || undefined,
      ...(payment === "naqd" && given ? { cash: given } : {}),
      ...(full ? { phone: full, name: name.trim() || person?.name || "" } : {}),
    });
    if (full && !person && name.trim()) app.notePerson(full, { name: name.trim(), added: new Date().toISOString() });
    app.toast("success", `${saleNumber(sale)} sotuv saqlandi`);
    setPhone(""); setName(""); setOffValue(""); setCash(""); setPayment("naqd");
    done(sale);
  };
  const round = (step: number) => Math.ceil(total / step) * step;
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-[10px] border-b border-[#f3edf8] px-[16px] py-[13px]">
        <IconTile icon={ShoppingBag} size={40} />
        <h2 className="flex-1 text-[19px] font-bold tracking-[-0.03em]">Savat {lines.length ? <span className="font-medium text-[#7d7590]">· {lines.reduce((all, line) => all + line.qty, 0)} ta</span> : null}</h2>
        {lines.length ? <button type="button" onClick={() => setLines([])} className="flex items-center gap-[6px] rounded-[10px] px-[10px] py-[6px] text-[14px] font-medium text-[#d3203f] hover:bg-[#fff3f5]"><Trash2 className="size-[16px]" />Tozalash</button> : null}
      </div>
      <div className="max-h-[38vh] overflow-y-auto px-[16px] max-md:max-h-none">
        {lines.map((line) => (
          <div key={line.key} className="flex items-center gap-[10px] border-b border-[#f6f1fa] py-[10px] last:border-0">
            <Bottle src={line.image} size={46} />
            <div className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[15px] font-semibold">{line.name}</b><span className="text-[13px] text-[#4f4860]">{line.meta}</span><b className="block text-[14.5px] font-semibold text-[#6b2190]">{somText(line.price * line.qty)}</b></div>
            <div className="flex h-[40px] items-center rounded-[11px] border border-[#e6ddef]">
              <button type="button" aria-label="Kamaytirish" onClick={() => qty(line.key, -1)} className="grid h-full w-[36px] place-items-center">{line.qty === 1 ? <X className="size-[16px] text-[#d3203f]" /> : <Minus className="size-[16px]" />}</button>
              <span className="w-[28px] text-center text-[15px] font-semibold">{line.qty}</span>
              <button type="button" aria-label="Ko'paytirish" onClick={() => qty(line.key, 1)} className="grid h-full w-[36px] place-items-center"><Plus className="size-[16px]" /></button>
            </div>
          </div>
        ))}
        {!lines.length ? <div className="py-[30px] text-center"><ScanBarcode className="mx-auto size-[40px] text-[#c9b2dc]" strokeWidth={1.4} /><p className="mt-[8px] text-[15px] text-[#5f5870]">Atirni bosing yoki kodini skanerlang.</p></div> : null}
      </div>
      <div className="space-y-[14px] border-t border-[#f3edf8] bg-[#fdfbfe] px-[16px] py-[14px]">
        <div className="grid grid-cols-2 gap-[10px]">
          <Label text="Mijoz telefoni" hint="(ixtiyoriy)" className="col-span-2"><span className="relative flex items-center"><UserRound className="pointer-events-none absolute left-[12px] size-[18px] text-[#7d7590]" /><input className={cn(field, "pl-[38px]")} inputMode="tel" value={phone} onChange={(event) => typePhone(event.target.value)} placeholder="+998 90 123 45 67" /></span></Label>
          {person ? (
            <div className="col-span-2 flex items-center gap-[10px] rounded-[12px] bg-[#f4ecfb] px-[12px] py-[9px]"><Face name={person.name} photo={person.card.photo} size={36} /><span className="min-w-0 flex-1 leading-[1.25]"><b className="block truncate text-[15px] font-semibold">{person.name}</b><span className="text-[13px] text-[#4f4860]">{person.kind} · {person.orders} ta xarid</span></span>{personal ? <Pill tone="pink">-{personal}%</Pill> : null}</div>
          ) : full.length === 17 ? (
            <Label text="Mijoz ismi" hint="(yangi mijoz)" className="col-span-2"><input className={field} value={name} onChange={(event) => setName(event.target.value.slice(0, 60))} placeholder="Ism va familiya" /></Label>
          ) : null}
        </div>
        <div>
          <span className="mb-[6px] block text-[14.5px] font-semibold">Chegirma</span>
          <div className="flex gap-[8px]">
            <span className="flex h-[44px] min-w-0 flex-1 items-center rounded-[11px] border border-[#e6ddef] bg-white focus-within:border-[#8a3db0]"><input aria-label="Chegirma" inputMode="numeric" value={offValue} onChange={(event) => setOffValue(offKind === "%" ? String(Math.min(100, digits(event.target.value)) || "") : spaced(digits(event.target.value)) === "0" ? "" : spaced(digits(event.target.value)))} placeholder="0" className="w-0 flex-1 px-[12px] text-[15px] outline-none" /></span>
            <div role="tablist" aria-label="Chegirma turi" className="flex rounded-[11px] border border-[#e6ddef] bg-white p-[3px]">{(["%", "so'm"] as const).map((kind) => <button key={kind} type="button" role="tab" aria-selected={offKind === kind} onClick={() => { setOffKind(kind); setOffValue(""); }} className={cn("h-[36px] rounded-[9px] px-[12px] text-[14.5px] font-semibold", offKind === kind ? "bg-[#6b2190] text-white" : "text-[#3d3650]")}>{kind}</button>)}</div>
          </div>
        </div>
        <div>
          <span className="mb-[6px] block text-[14.5px] font-semibold">To&apos;lov usuli</span>
          <div className="grid grid-cols-4 gap-[8px]">{COUNTER_PAY.map((way) => <button key={way} type="button" aria-pressed={payment === way} onClick={() => setPayment(way)} className={cn("flex h-[62px] flex-col items-center justify-center gap-[4px] rounded-[13px] border text-[13.5px] font-semibold", payment === way ? "border-[#8a3db0] bg-[#f4ecfb] text-[#5c1a7b] ring-2 ring-[#8a3db0]/20" : "border-[#eee5f5] bg-white hover:bg-[#faf6fd]")}><PayLogo id={way} size={22} />{PAY_NAME[way]}</button>)}</div>
        </div>
        {payment === "naqd" && total ? (
          <div>
            <Label text="Mijoz bergan pul"><span className="relative flex items-center"><Banknote className="pointer-events-none absolute left-[12px] size-[18px] text-[#7d7590]" /><input className={cn(field, "pl-[38px] pr-[46px]")} inputMode="numeric" value={cash} onChange={(event) => setCash(spaced(digits(event.target.value)) === "0" ? "" : spaced(digits(event.target.value)))} placeholder={spaced(total)} /><span className="absolute right-[12px] text-[14px] text-[#5f5870]">so&apos;m</span></span></Label>
            <div className="mt-[8px] flex flex-wrap gap-[6px]">{[...new Set([total, round(50_000), round(100_000), round(500_000)])].map((value) => <button key={value} type="button" onClick={() => setCash(spaced(value))} className="h-[34px] rounded-full border border-[#eee5f5] bg-white px-[12px] text-[13.5px] font-medium hover:bg-[#faf6fd]">{value === total ? "Aniq summa" : spaced(value)}</button>)}</div>
          </div>
        ) : null}
        <div>
          <span className="mb-[6px] block text-[14.5px] font-semibold">Sotuvchi</span>
          <div className="flex gap-[8px]">
            <span className="relative flex min-w-0 flex-1 items-center"><select aria-label="Sotuvchi" value={seller} onChange={(event) => setSeller(event.target.value)} className={cn(field, "appearance-none pr-[36px]")}><option value="">Tanlanmagan</option>{app.data.sellers.map((one) => <option key={one} value={one}>{one}</option>)}</select><ChevronDown className="pointer-events-none absolute right-[12px] size-[18px]" /></span>
            <button type="button" onClick={newSeller} className={cn(softBtn, "h-[44px] px-[12px] text-[14.5px]")}><Plus className="size-[17px]" />Qo&apos;shish</button>
          </div>
        </div>
        <dl className="space-y-[6px] rounded-[14px] bg-white p-[12px] text-[15px] shadow-[inset_0_0_0_1px_#f0e8f6]">
          <div className="flex justify-between"><dt className="text-[#4f4860]">Mahsulotlar</dt><dd className="font-medium">{somText(sum)}</dd></div>
          {off ? <div className="flex justify-between text-[#d1205e]"><dt>Chegirma</dt><dd className="font-medium">−{somText(off)}</dd></div> : null}
          <div className="flex items-baseline justify-between border-t border-dashed border-[#e6ddef] pt-[8px]"><dt className="font-semibold">To&apos;lanadi</dt><dd className="text-[24px] font-bold tracking-[-0.03em] text-[#5c1a7b]">{somText(total)}</dd></div>
          {change > 0 ? <div className="flex justify-between rounded-[10px] bg-[#e3f6e6] px-[10px] py-[6px] text-[#1d8a3a]"><dt className="font-semibold">Qaytim</dt><dd className="font-bold">{somText(change)}</dd></div> : null}
          {short_ ? <p role="alert" className="rounded-[10px] bg-[#ffe5e9] px-[10px] py-[6px] text-[14px] text-[#d3203f]">Berilgan pul {somText(total - given)} kam.</p> : null}
        </dl>
        <button type="button" disabled={!lines.length || short_} onClick={sell} className={cn(mainBtn, "h-[58px] w-full text-[18px]")}><Wallet className="size-[21px]" />{lines.length ? `Sotish · ${somText(total)}` : "Sotish"}</button>
      </div>
    </Card>
  );
}

// ---- Chek ----

/** The receipt on screen; "Chop etish" prints only it, sized for a receipt printer. */
function ReceiptModal({ sale, close, again, giveBack }: { sale: Sale; close: () => void; again?: boolean; giveBack?: () => void }) {
  const site = useSite();
  const lineSum = (line: SaleLine) => line.price * line.qty;
  return (
    <Modal label={`Chek ${saleNumber(sale)}`} close={close} className="md:max-w-[440px]">
      <div className="px-[22px] py-[18px]">
        <div data-chek className="mx-auto max-w-[340px] rounded-[16px] border border-dashed border-[#d9c8e8] bg-white px-[18px] py-[16px] font-mono text-[13.5px] leading-[1.5] text-[#1d1726]">
          <div className="text-center"><b className="block font-sans text-[18px]">{site.name}</b>{site.address ? <span className="block">{site.address}</span> : null}{site.phone ? <span className="block">{site.phone}</span> : null}</div>
          <div className="my-[10px] border-t border-dashed border-[#bbb]" />
          <div className="flex justify-between"><span>Chek</span><b>{saleNumber(sale)}</b></div>
          <div className="flex justify-between"><span>Sana</span><span>{dateText(sale.at)}, {clock(sale.at)}</span></div>
          {sale.seller ? <div className="flex justify-between"><span>Sotuvchi</span><span>{sale.seller}</span></div> : null}
          {sale.name || sale.phone ? <div className="flex justify-between gap-2"><span>Mijoz</span><span className="truncate text-right">{sale.name || sale.phone}</span></div> : null}
          <div className="my-[10px] border-t border-dashed border-[#bbb]" />
          {sale.lines.map((line, index) => (
            <div key={index} className="mb-[6px]"><span className="block">{line.name}</span><div className="flex justify-between text-[#4f4860]"><span>{line.meta.replace(" • ", " ")} × {line.qty}</span><span className="text-[#1d1726]">{spaced(lineSum(line))}</span></div></div>
          ))}
          <div className="my-[10px] border-t border-dashed border-[#bbb]" />
          {sale.off ? <><div className="flex justify-between"><span>Jami</span><span>{spaced(sale.sum)}</span></div><div className="flex justify-between"><span>Chegirma</span><span>−{spaced(sale.off)}</span></div></> : null}
          <div className="flex justify-between font-sans text-[17px] font-bold"><span>TO&apos;LANDI</span><span>{somText(sale.total)}</span></div>
          <div className="flex justify-between"><span>To&apos;lov</span><span>{PAY_NAME[sale.payment]}</span></div>
          {sale.cash ? <><div className="flex justify-between"><span>Berildi</span><span>{spaced(sale.cash)}</span></div><div className="flex justify-between"><span>Qaytim</span><span>{spaced(sale.cash - sale.total)}</span></div></> : null}
          {sale.back ? <p className="mt-[8px] text-center font-sans font-bold text-[#d3203f]">QAYTARILGAN · {dateText(sale.back)}</p> : null}
          <p className="mt-[10px] text-center">Xaridingiz uchun rahmat!</p>
        </div>
        <div className="mt-[16px] flex flex-wrap gap-[10px]">
          <button type="button" onClick={() => window.print()} className={cn(softBtn, "h-[50px] flex-1 text-[16px]")}><Printer className="size-[19px]" />Chop etish</button>
          {again ? <button type="button" onClick={close} className={cn(mainBtn, "h-[50px] flex-1 text-[16px]")}><Plus className="size-[19px]" />Yangi sotuv</button> : null}
          {giveBack && !sale.back ? <button type="button" onClick={giveBack} className={cn(softBtn, "h-[50px] flex-1 text-[16px] text-[#d3203f]")}><RotateCcw className="size-[18px]" />Qaytarish</button> : null}
        </div>
      </div>
    </Modal>
  );
}

// ---- Sotuvlar va kassa hisobi ----

function History({ app, opened }: { app: AtirApp; opened: string | null }) {
  const router = useRouter();
  const first = app.data.sales.find((sale) => sale.id === opened);
  const [day, setDay] = useState(() => (first ? dayKey(first.at) : todayKey()));
  const [open, setOpen] = useState<string | null>(first ? first.id : null);
  const sales = app.data.sales.filter((sale) => dayKey(sale.at) === day);
  const kept = sales.filter((sale) => !sale.back);
  const online = app.orders.filter((order) => order.at && dayKey(order.at) === day && order.status !== "bekor");
  const takings = kept.reduce((sum, sale) => sum + sale.total, 0);
  const onlineSum = online.reduce((sum, order) => sum + order.total, 0);
  const byPay = COUNTER_PAY.map((way) => [way, kept.filter((sale) => sale.payment === way).reduce((sum, sale) => sum + sale.total, 0)] as const);
  const bySeller = [...new Set(kept.map((sale) => sale.seller || "Tanlanmagan"))].map((who) => [who, kept.filter((sale) => (sale.seller || "Tanlanmagan") === who)] as const).sort((a, b) => b[1].length - a[1].length);
  const shown = app.data.sales.find((sale) => sale.id === open);
  const shift = (days: number) => { const date = new Date(`${day}T12:00:00`); date.setDate(date.getDate() + days); setDay(dayKey(date.toISOString())); };
  const giveBack = (sale: Sale) => {
    if (!window.confirm(`${saleNumber(sale)} qaytarilsinmi? ${somText(sale.total)} mijozga qaytariladi, flakonlar omborga qaytadi.`)) return;
    app.giveBack(sale.id);
    app.toast("success", `${saleNumber(sale)} qaytarildi, qoldiq tiklandi`);
  };
  const exportDay = () => downloadTable(`kassa-${day}.csv`, [["Chek", "Vaqt", "Mahsulotlar", "Sotuvchi", "Mijoz", "To'lov", "Chegirma", "Summa", "Holat"], ...sales.map((sale) => [saleNumber(sale), clock(sale.at), sale.lines.map((line) => `${line.name} (${line.meta}) × ${line.qty}`).join("; "), sale.seller ?? "", sale.name || sale.phone || "", PAY_NAME[sale.payment], sale.off, sale.total, sale.back ? "Qaytarilgan" : "Sotilgan"]), [], ["Do'kon tushumi", takings], ["Onlayn buyurtmalar", onlineSum], ...byPay.map(([way, sum]) => [PAY_NAME[way], sum])]);
  const isToday = day === todayKey();
  return (
    <>
      <div className="flex flex-wrap items-center gap-[10px]">
        <div className="flex items-center rounded-[13px] border border-[#ebe2f3] bg-white p-[3px]">
          <button type="button" aria-label="Oldingi kun" onClick={() => shift(-1)} className="grid size-[42px] place-items-center rounded-[10px] hover:bg-[#f8f2fc]"><ChevronDown className="size-[20px] rotate-90" /></button>
          <label className="relative flex h-[42px] items-center gap-[8px] px-[10px] text-[16px] font-semibold"><CalendarDays className="size-[19px] text-[#7a2a9b]" />{isToday ? "Bugun" : dateText(`${day}T12:00:00`)}<input type="date" aria-label="Kunni tanlash" value={day} max={todayKey()} onChange={(event) => event.target.value && setDay(event.target.value)} className="absolute inset-0 opacity-0" /></label>
          <button type="button" aria-label="Keyingi kun" disabled={isToday} onClick={() => shift(1)} className="grid size-[42px] place-items-center rounded-[10px] hover:bg-[#f8f2fc] disabled:opacity-30"><ChevronDown className="size-[20px] -rotate-90" /></button>
        </div>
        {!isToday ? <button type="button" onClick={() => setDay(todayKey())} className={cn(softBtn, "h-[48px] px-[14px] text-[15px]")}>Bugunga qaytish</button> : null}
        <button type="button" onClick={exportDay} disabled={!sales.length} className={cn(softBtn, "ml-auto h-[48px] px-[16px] text-[15px]")}><Download className="size-[18px]" />Kun hisobi (Excel)</button>
      </div>
      <div className="grid grid-cols-4 gap-[14px] max-xl:grid-cols-2 max-md:gap-[10px]">
        <Stat icon={Store} label="Do'kon tushumi" value={somText(takings)} />
        <Stat icon={Receipt} label="Cheklar" value={`${kept.length} ta`} />
        <Stat icon={Coins} label="O'rtacha chek" value={somText(kept.length ? takings / kept.length : 0)} />
        <Link href="/kabinet/buyurtmalar" className="min-w-0"><Stat icon={ShoppingBag} label={`Onlayn · ${online.length} ta buyurtma`} value={somText(onlineSum)} className="h-full hover:shadow-[0_10px_28px_rgba(90,40,130,.12)]" /></Link>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_380px] items-start gap-[16px] max-xl:grid-cols-1">
        <Card className="overflow-hidden max-md:border-0 max-md:bg-transparent max-md:shadow-none">
          <div className="grid grid-cols-[96px_70px_minmax(0,1fr)_130px_110px_140px_44px] items-center gap-x-[10px] border-b border-[#f3edf8] bg-[#fbf7fe] px-[14px] py-[11px] text-[14.5px] font-semibold max-md:hidden"><span>Chek</span><span>Vaqt</span><span>Mahsulotlar</span><span>Sotuvchi</span><span>To&apos;lov</span><span className="text-right">Summa</span><span /></div>
          {sales.map((sale) => (
            <button key={sale.id} type="button" onClick={() => setOpen(sale.id)} className={cn("grid w-full grid-cols-[96px_70px_minmax(0,1fr)_130px_110px_140px_44px] items-center gap-x-[10px] border-b border-[#f6f1fa] px-[14px] py-[10px] text-left last:border-0 hover:bg-[#fcf9fe] max-md:mb-[10px] max-md:grid-cols-[minmax(0,1fr)_auto] max-md:gap-y-[4px] max-md:rounded-[16px] max-md:border max-md:border-[#f0e8f6] max-md:bg-white max-md:p-[12px]", sale.back && "opacity-60")}>
              <Pill tone={sale.back ? "gray" : "purple"} className="w-fit">{saleNumber(sale)}</Pill>
              <span className="text-[15px] max-md:text-right max-md:text-[14px] max-md:text-[#4f4860]">{clock(sale.at)}</span>
              <span className="flex min-w-0 items-center gap-[10px] max-md:col-span-2"><span className="flex shrink-0 -space-x-[10px]">{sale.lines.slice(0, 2).map((line, index) => <Bottle key={index} src={line.image} size={38} className="ring-2 ring-white" />)}</span><span className="min-w-0 text-[14.5px] leading-[1.3]">{sale.lines.map((line, index) => <span key={index} className="block truncate">{line.name} <span className="text-[#7d7590]">· {line.meta.replace(" • ", " ")}{line.qty > 1 ? ` × ${line.qty}` : ""}</span></span>)}</span></span>
              <span className="truncate text-[14.5px] text-[#3d3650] max-md:hidden">{sale.seller || "—"}</span>
              <span className="flex items-center gap-[6px] text-[14.5px]"><PayLogo id={sale.payment} size={18} />{PAY_NAME[sale.payment]}</span>
              <b className="text-right text-[16px] font-semibold">{sale.back ? <span className="text-[14px] font-medium text-[#d3203f]">Qaytarilgan</span> : somText(sale.total)}</b>
              <ChevronDown className="size-[18px] -rotate-90 justify-self-end max-md:hidden" />
            </button>
          ))}
          {!sales.length ? <p className="px-6 py-14 text-center text-[16px] text-[#5f5870]">{isToday ? "Bugun do'konda hali sotuv bo'lmadi." : "Bu kunda do'konda sotuv bo'lmagan."}{isToday ? <> <button type="button" onClick={() => router.push("/kabinet/kassa")} className="font-semibold text-[#6b2190]">Kassani ochish</button></> : null}</p> : null}
        </Card>
        <div className="space-y-[14px]">
          <Card className="p-[16px]">
            <Title icon={Wallet} title="Kassa hisobi" sub="Smena oxirida pulni shu bilan solishtiring." className="[&_h2]:text-[19px]" />
            <div className="mt-[12px] space-y-[8px]">
              {byPay.map(([way, sum]) => <div key={way} className="flex items-center gap-[10px] rounded-[12px] border border-[#f3edf8] px-[12px] py-[9px] text-[15px]"><PayLogo id={way} size={22} /><span className="flex-1">{way === "naqd" ? "Kassadagi naqd pul" : PAY_NAME[way]}</span><b className="font-semibold">{somText(sum)}</b></div>)}
              <div className="flex items-center justify-between rounded-[12px] bg-[#f4ecfb] px-[12px] py-[10px] text-[16px]"><span className="font-semibold">Jami do&apos;kon</span><b className="text-[18px] font-bold text-[#5c1a7b]">{somText(takings)}</b></div>
              {sales.length - kept.length ? <p className="text-[14px] text-[#5f5870]">{sales.length - kept.length} ta chek qaytarilgan, ular jamiga kirmaydi.</p> : null}
            </div>
          </Card>
          {bySeller.length ? (
            <Card className="p-[16px]">
              <Title icon={UserRound} title="Sotuvchilar" className="[&_h2]:text-[19px]" />
              <div className="mt-[10px] space-y-[8px]">{bySeller.map(([who, list]) => <div key={who} className="flex items-center gap-[10px] text-[15px]"><Face name={who} size={34} /><span className="min-w-0 flex-1 truncate">{who}</span><span className="text-[#5f5870]">{list.length} ta</span><b className="w-[130px] text-right font-semibold">{somText(list.reduce((sum, sale) => sum + sale.total, 0))}</b></div>)}</div>
            </Card>
          ) : null}
        </div>
      </div>
      {shown ? <ReceiptModal sale={shown} close={() => { setOpen(null); if (opened) router.replace("/kabinet/kassa", { scroll: false }); }} giveBack={() => giveBack(shown)} /> : null}
    </>
  );
}
