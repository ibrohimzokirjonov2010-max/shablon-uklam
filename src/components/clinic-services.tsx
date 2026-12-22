"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Clock, Copy, Crown, Drill, Ellipsis, Info, Layers, LayoutGrid, MessageSquareMore, Microscope, MoreHorizontal, Pencil, PencilLine, Plus, ShieldPlus, Stethoscope, Syringe, Trash2, X } from "lucide-react";
import { Card, DotsMenu, Field, Modal, ModalHead, PageHead, PhoneScreen, PhoneSearch, Stat, Tabs, Toggle, Tooth, dangerBtn, input, mainBtn, softBtn, wide, useMoney } from "./clinic-kit";
import { useMenu } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";
import { longTime, minutesOf } from "@/lib/salon";
import type { Product } from "@/lib/data/types";

const LENGTHS = [10, 15, 20, 30, 40, 45, 60, 75, 90, 120, 150, 180, 240];
const COLORS = [
  ["bg-[#e8f1ff] text-[#0060FF]", "bg-[#e3eeff] text-[#1d5fd6]"],
  ["bg-[#e4f7e8] text-[#16a34a]", "bg-[#e4f7e8] text-[#15803d]"],
  ["bg-[#f3e8ff] text-[#a21caf]", "bg-[#f3e8ff] text-[#86198f]"],
  ["bg-[#fff1df] text-[#ea7a0c]", "bg-[#fff0df] text-[#c2570c]"],
  ["bg-[#e0f6f1] text-[#0f766e]", "bg-[#dcf5ee] text-[#0f766e]"],
  ["bg-[#ffe7ef] text-[#db2777]", "bg-[#f1f3f7] text-[#3a4160]"],
] as const;
/** Each category keeps one icon and one colour; the icon is guessed from its name. */
function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const text = name.toLowerCase();
  const props = { className, strokeWidth: 1.8 };
  if (/konsult|maslahat|qabul|ko'rik/.test(text)) return <MessageSquareMore {...props} />;
  if (/profilak|gigien|tozal/.test(text)) return <ShieldPlus {...props} />;
  if (/protez|kron|koronka/.test(text)) return <Crown {...props} />;
  if (/implant/.test(text)) return <Drill {...props} />;
  if (/tahlil|laborator/.test(text)) return <Microscope {...props} />;
  if (/diagnost|uzi|rentgen|snimok/.test(text)) return <Stethoscope {...props} />;
  if (/ukol|emlash|vaksin|og'riqsiz/.test(text)) return <Syringe {...props} />;
  if (/boshqa/.test(text)) return <Ellipsis {...props} />;
  return <Tooth {...props} />;
}
const NEW_CATEGORY = "__yangi__";

type Draft = { name: string; category: string; other: string; price: string; minutes: number; description: string; active: boolean; online: boolean; showPrice: boolean };
const draftOf = (product?: Product, category = ""): Draft => ({
  name: product?.name ?? "", category: product?.category.trim() || category, other: "", price: product?.price ? String(product.price) : "",
  minutes: product ? minutesOf(product) : 30, description: product?.description ?? "", active: product?.active ?? true, online: !product?.offline, showPrice: !product?.hidePrice,
});
const spaced = (value: string) => (value ? Number(value).toLocaleString("ru-RU").replace(/\u00a0/g, " ") : "");

/** The fields of one service: used in the panel on the right and in the "new service" window. */
function ServiceFields({ draft, set, categories, big }: { draft: Draft; set: (patch: Partial<Draft>) => void; categories: { name: string; tone: number }[]; big?: boolean }) {
  const { style } = useApp();
  const chosen = categories.find((one) => one.name === draft.category);
  return (
    <div className={cn("grid gap-[14px]", big && "md:grid-cols-[1.35fr_1fr] md:gap-x-[28px] md:gap-y-[18px]")}>
      <Field label="Xizmat nomi" must>
        <span className="relative block">{big ? <Tooth className="pointer-events-none absolute left-[14px] top-[13px] size-[20px] text-[#0060FF]" /> : null}<input value={draft.name} onChange={(event) => set({ name: event.target.value })} placeholder="Masalan: Kariesni davolash (plomba)" className={cn(input, big && "pl-[44px]")} /></span>
      </Field>
      <Field label="Kategoriya" must>
        <span className="relative block">
          <span className={cn("pointer-events-none absolute left-[12px] top-[11px] grid size-[24px] place-items-center rounded-[7px]", COLORS[chosen?.tone ?? 0][0])}><CategoryIcon name={draft.category === NEW_CATEGORY ? draft.other : draft.category} className="size-[17px]" /></span>
          <select value={draft.category} onChange={(event) => set({ category: event.target.value })} className={cn(input, "appearance-none pl-[46px] pr-9")}>
            <option value="" disabled>Tanlang</option>
            {categories.map((one) => <option key={one.name} value={one.name}>{one.name}</option>)}
            <option value={NEW_CATEGORY}>+ Yangi kategoriya</option>
          </select>
          <span aria-hidden className="pointer-events-none absolute right-[16px] top-[17px] size-[8px] rotate-45 border-b-2 border-r-2 border-ink" />
        </span>
        {draft.category === NEW_CATEGORY ? <input autoFocus value={draft.other} onChange={(event) => set({ other: event.target.value })} placeholder="Kategoriya nomi, masalan: Ortodontiya" className={cn(input, "mt-[8px]")} /> : null}
      </Field>
      <div className={big ? "contents" : "grid grid-cols-[1fr_1fr] gap-[12px]"}>
        <Field label="Narx" must>
          <span className="flex h-[46px] overflow-hidden rounded-[11px] border border-[#e1e6f0] focus-within:border-[#0060FF] focus-within:ring-2 focus-within:ring-[#0060FF]/15">
            {big ? <Layers className="ml-[14px] mt-[12px] size-[20px] shrink-0 text-[#2c3350]" /> : null}
            <input inputMode="numeric" value={spaced(draft.price)} onChange={(event) => set({ price: event.target.value.replace(/\D/g, "").slice(0, 10) })} placeholder="0" className="min-w-0 flex-1 bg-white px-3.5 text-[15.5px] outline-none" />
            <span className="grid shrink-0 place-items-center bg-[#f4f6fa] px-[14px] text-[15px] text-[#2c3350]">{style.currency === "usd" ? "$" : "so'm"}</span>
          </span>
        </Field>
        <Field label="Davomiylik" must>
          <span className="relative block">
            <Clock className="pointer-events-none absolute left-[14px] top-[13px] size-[20px] text-[#2c3350]" />
            <select value={draft.minutes} onChange={(event) => set({ minutes: Number(event.target.value) })} className={cn(input, "appearance-none pl-[44px] pr-9")}>{[...new Set([...LENGTHS, draft.minutes])].sort((a, b) => a - b).map((one) => <option key={one} value={one}>{longTime(one)}</option>)}</select>
            <span aria-hidden className="pointer-events-none absolute right-[16px] top-[17px] size-[8px] rotate-45 border-b-2 border-r-2 border-ink" />
          </span>
        </Field>
      </div>
      <Field label="Qisqacha tavsif" className={cn(big && "md:col-span-2")}>
        <span className="relative block">
          <textarea rows={big ? 3 : 3} value={draft.description} onChange={(event) => set({ description: event.target.value.slice(0, 200) })} placeholder="Bemor saytda ko'radigan qisqa izoh" className={cn(input, "h-auto resize-y py-3 pb-7")} />
          <span className="pointer-events-none absolute bottom-[10px] right-[14px] text-[13px] text-[#4a5272]">{draft.description.length} / 200</span>
        </span>
      </Field>
    </div>
  );
}

function Hint({ text }: { text: string }) {
  return <span className="group relative inline-flex"><Info tabIndex={0} aria-label={text} className="size-[19px] text-[#4a5272] outline-none" strokeWidth={1.8} /><span role="tooltip" className="pointer-events-none absolute bottom-[26px] left-1/2 z-10 hidden w-[240px] -translate-x-1/2 rounded-[10px] bg-[#1b2340] px-3 py-2 text-[13px] font-normal leading-[1.4] text-white shadow-lg group-focus-within:block group-hover:block">{text}</span></span>;
}

function check(draft: Draft, products: Product[], id?: string) {
  const category = draft.category === NEW_CATEGORY ? draft.other.trim() : draft.category.trim();
  if (!draft.name.trim()) return "Xizmat nomini yozing";
  if (!category) return "Kategoriyani tanlang yoki yangisini yozing";
  if (!Number(draft.price)) return "Narxni yozing";
  if (products.some((one) => one.id !== id && one.name.trim().toLowerCase() === draft.name.trim().toLowerCase())) return "Bu nomli xizmat allaqachon bor";
  return "";
}
const productOf = (draft: Draft, base: Product): Product => ({
  ...base, name: draft.name.trim(), category: draft.category === NEW_CATEGORY ? draft.other.trim() : draft.category.trim(), price: Number(draft.price), salePrice: undefined,
  minutes: draft.minutes, description: draft.description.trim(), active: draft.active, offline: draft.online ? undefined : true, hidePrice: draft.showPrice ? undefined : true,
});

/** "Yangi xizmat qo'shish" window. */
function NewService({ categories, start, close }: { categories: { name: string; tone: number }[]; start: string; close: () => void }) {
  const menu = useMenu();
  const { toast } = useApp();
  const [draft, setDraft] = useState(() => draftOf(undefined, start));
  const [error, setError] = useState("");
  const set = (patch: Partial<Draft>) => { setDraft((now) => ({ ...now, ...patch })); setError(""); };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const problem = check(draft, menu.products);
    if (problem) { setError(problem); return; }
    const id = menu.newId("xizmat");
    menu.save(productOf(draft, { id, name: "", sku: `KL-${id.slice(-4).toUpperCase()}`, category: "", price: 0, stock: 10, active: true, image: "/design/st/blank.svg", description: "", sizes: [], colors: [] }));
    toast("success", `${draft.name.trim()} qo'shildi`);
    close();
  };
  const line = (on: boolean, change: (on: boolean) => void, text: string, hint: string) => <div className="flex items-center gap-[16px] py-[10px]"><Toggle on={on} set={change} name={text} /><span className="text-[16px] font-medium">{text}</span><Hint text={hint} /></div>;
  return (
    <Modal label="Yangi xizmat qo'shish" close={close} className="md:max-w-[860px]">
      <ModalHead icon={Tooth} title="Yangi xizmat qo'shish" sub="Klinikangizdagi yangi xizmatni qo'shing" close={close} />
      <form noValidate onSubmit={save}>
        <div className="p-[24px] max-md:p-[16px]">
          <ServiceFields big draft={draft} set={set} categories={categories} />
          <div className="mt-[22px] rounded-[16px] bg-[#f4f7fd] p-[6px] pt-0">
            <h3 className="px-[18px] py-[14px] text-[17px] font-bold">Qo&apos;shimcha sozlamalar</h3>
            <div className="rounded-[12px] bg-white px-[18px] py-[6px]">
              {line(draft.active, (active) => set({ active }), "Faol (buyurtma qabul qilish mumkin)", "O'chirilsa, xizmat saytda ko'rinmaydi va unga yozilib bo'lmaydi.")}
              {line(draft.online, (online) => set({ online }), "Online yozuvda ko'rsatish", "Bemor saytdan shu xizmatga vaqt tanlab yozila oladi. O'chirilsa, saytda «Qo'ng'iroq qilish» tugmasi chiqadi.")}
              {line(draft.showPrice, (showPrice) => set({ showPrice }), "Narxni bemorga ko'rsatish", "O'chirilsa, saytda narx o'rniga «Narxini so'rang» yoziladi.")}
            </div>
          </div>
          {error ? <p role="alert" className="mt-[14px] text-[14.5px] font-medium text-[#d61f3a]">{error}</p> : null}
        </div>
        <footer className="flex justify-end gap-[16px] border-t border-[#eef1f7] p-[22px] max-md:sticky max-md:bottom-0 max-md:bg-white max-md:p-[16px]">
          <button type="button" onClick={close} className={cn(softBtn, "h-[56px] px-[32px] text-[17px] max-md:flex-1")}>Bekor qilish</button>
          <button type="submit" className={cn(mainBtn, "h-[56px] px-[32px] text-[17px] max-md:flex-1")}><Plus className="size-[22px]" /> Qo&apos;shish</button>
        </footer>
      </form>
    </Modal>
  );
}

/** "Xizmatni tahrirlash": the panel on the right on a wide screen, a window on a phone. */
function EditPanel({ product, categories, close, saved }: { product: Product; categories: { name: string; tone: number }[]; close: () => void; saved?: () => void }) {
  const menu = useMenu();
  const { toast } = useApp();
  const [draft, setDraft] = useState(() => draftOf(product));
  const [error, setError] = useState("");
  const set = (patch: Partial<Draft>) => { setDraft((now) => ({ ...now, ...patch })); setError(""); };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const problem = check(draft, menu.products, product.id);
    if (problem) { setError(problem); return; }
    menu.save(productOf(draft, product));
    toast("success", "Xizmat saqlandi");
    saved?.();
  };
  return (
    <form noValidate onSubmit={save}>
      <div className="mb-[18px] flex items-center gap-[12px]"><PencilLine className="size-[28px] text-[#0060FF]" strokeWidth={1.8} /><h2 className="flex-1 text-[21px] font-bold tracking-[-0.03em]">Xizmatni tahrirlash</h2><button type="button" aria-label="Yopish" onClick={close} className="grid size-[38px] place-items-center rounded-full hover:bg-[#f2f5fb] xl:hidden"><X className="size-[22px]" /></button></div>
      <ServiceFields draft={draft} set={set} categories={categories} />
      <div className="mt-[16px]"><span className="mb-[8px] block text-[14.5px] font-medium">Holat</span><span className="flex items-center gap-[12px]"><Toggle on={draft.active} set={(active) => set({ active })} name="Faol" /><span className="text-[14.5px]">Faol (buyurtma qabul qilish mumkin)</span></span></div>
      <div className="mt-[10px] space-y-[8px] text-[14px] text-[#4a5272]">
        <span className="flex items-center gap-[12px]"><Toggle on={draft.online} set={(online) => set({ online })} name="Online yozuvda ko'rsatish" />Online yozuvda ko&apos;rsatish</span>
        <span className="flex items-center gap-[12px]"><Toggle on={draft.showPrice} set={(showPrice) => set({ showPrice })} name="Narxni bemorga ko'rsatish" />Narxni bemorga ko&apos;rsatish</span>
      </div>
      {error ? <p role="alert" className="mt-[12px] text-[14px] font-medium text-[#d61f3a]">{error}</p> : null}
      <div className="mt-[20px] grid grid-cols-2 gap-[12px]">
        <button type="button" onClick={() => { setDraft(draftOf(product)); setError(""); close(); }} className={cn(softBtn, "h-[52px] text-[16px]")}>Bekor qilish</button>
        <button type="submit" className={cn(mainBtn, "h-[52px] text-[16px]")}><Check className="size-[20px]" /> Saqlash</button>
      </div>
    </form>
  );
}

function RowMenu({ product, edit }: { product: Product; edit: () => void }) {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const menu = useMenu();
  const { toast } = useApp();
  const row = "flex h-[40px] w-full items-center gap-3 rounded-[9px] px-3 text-left text-[14.5px] text-ink hover:bg-[#f2f5fb]";
  const copy = () => {
    let name = `${product.name} (nusxa)`;
    for (let index = 2; menu.products.some((one) => one.name === name); index += 1) name = `${product.name} (nusxa ${index})`;
    menu.save({ ...product, id: menu.newId("xizmat"), name });
    toast("success", `${name} qo'shildi`);
    setOpen(false);
  };
  return (
    <span className="relative" onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); setAsking(false); } }}>
      <button type="button" aria-label={`${product.name}: amallar`} aria-expanded={open} onClick={() => { setOpen(!open); setAsking(false); }} className="grid size-[36px] place-items-center rounded-full hover:bg-[#eef2fa]"><MoreHorizontal className="size-[20px]" /></button>
      {open ? (
        <>
          <span className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <span className="absolute right-0 top-[38px] z-40 block w-[230px] rounded-[13px] border border-[#e9edf5] bg-white p-1.5 shadow-[0_14px_36px_rgba(10,30,80,.16)]">
            {asking ? (
              <span className="block p-2 text-[14px]"><b>{product.name}</b> o&apos;chirilsinmi? Saytdan ham olib tashlanadi.<span className="mt-2 flex gap-2"><button type="button" onClick={() => setAsking(false)} className={cn(softBtn, "h-[36px] flex-1 text-[14px]")}>Yo&apos;q</button><button type="button" onClick={() => { menu.remove(product.id); toast("success", "Xizmat o'chirildi"); setOpen(false); }} className="h-[36px] flex-1 rounded-[11px] bg-[#d61f3a] text-[14px] font-semibold text-white">O&apos;chirish</button></span></span>
            ) : (
              <>
                <button type="button" onClick={() => { setOpen(false); edit(); }} className={row}><Pencil className="size-[18px]" /> Tahrirlash</button>
                <button type="button" onClick={copy} className={row}><Copy className="size-[18px]" /> Nusxa olish</button>
                <button type="button" onClick={() => setAsking(true)} className={cn(row, "text-[#d61f3a]")}><Trash2 className="size-[18px]" /> O&apos;chirish</button>
              </>
            )}
          </span>
        </>
      ) : null}
    </span>
  );
}

/** A service on a phone: three short steps on a screen of their own, for a new one or for changes. */
function ServiceWizard({ product, categories, start, close }: { product?: Product; categories: { name: string; tone: number }[]; start: string; close: () => void }) {
  const cash = useMoney();
  const menu = useMenu();
  const { toast } = useApp();
  const [draft, setDraft] = useState(() => draftOf(product, start));
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [asking, setAsking] = useState(false);
  const set = (patch: Partial<Draft>) => { setDraft((now) => ({ ...now, ...patch })); setError(""); };
  const first = () => check(draft, menu.products, product?.id);
  const next = () => { const problem = first(); if (problem) { setError(problem); setStep(1); return; } setStep(step + 1); };
  const save = () => {
    const problem = first();
    if (problem) { setError(problem); setStep(1); return; }
    if (product) { menu.save(productOf(draft, product)); toast("success", "Xizmat saqlandi"); close(); return; }
    const id = menu.newId("xizmat");
    menu.save(productOf(draft, { id, name: "", sku: `KL-${id.slice(-4).toUpperCase()}`, category: "", price: 0, stock: 10, active: true, image: "/design/st/blank.svg", description: "", sizes: [], colors: [] }));
    toast("success", `${draft.name.trim()} qo'shildi`);
    close();
  };
  const steps = ["Asosiy ma'lumotlar", "Qo'shimcha", "Tasdiqlash"];
  const category = draft.category === NEW_CATEGORY ? draft.other.trim() : draft.category;
  const toggle = (on: boolean, change: (on: boolean) => void, text: string, hint: string) => <div className="flex items-start gap-[14px] border-b border-[#f0f2f7] py-[14px] last:border-0"><Toggle on={on} set={change} name={text} /><span className="min-w-0 flex-1"><b className="block text-[15.5px] font-semibold">{text}</b><span className="text-[13.5px] text-[#4a5272]">{hint}</span></span></div>;
  const line = (label: string, value: string) => <div className="flex justify-between gap-[12px] border-b border-[#f0f2f7] py-[11px] text-[15px] last:border-0"><span className="text-[#4a5272]">{label}</span><b className="text-right font-semibold">{value}</b></div>;
  const foot = product ? (
    <div className="grid grid-cols-2 gap-[10px]">
      <button type="button" onClick={close} className={cn(softBtn, "h-[52px] text-[16px]")}>Bekor qilish</button>
      <button type="button" onClick={save} className={cn(mainBtn, "h-[52px] text-[16px]")}><Check className="size-[20px]" />Saqlash</button>
    </div>
  ) : (
    <div className="grid grid-cols-2 gap-[10px]">
      <button type="button" onClick={() => (step === 1 ? close() : setStep(step - 1))} className={cn(softBtn, "h-[52px] text-[16px]")}>{step === 1 ? "Bekor qilish" : "Orqaga"}</button>
      {step < 3 ? <button type="button" onClick={next} className={cn(mainBtn, "h-[52px] text-[16px]")}>Davom etish<ArrowRight className="size-[19px]" /></button>
        : <button type="button" onClick={save} className={cn(mainBtn, "h-[52px] text-[16px]")}><Plus className="size-[20px]" />Qo&apos;shish</button>}
    </div>
  );
  return (
    <PhoneScreen title={product ? "Xizmatni tahrirlash" : "Yangi xizmat qo'shish"} back={close} foot={<>{error ? <p role="alert" className="mb-[8px] text-[14px] font-medium text-[#d61f3a]">{error}</p> : null}{foot}</>}
      action={product ? <DotsMenu label="Xizmat amallari" items={[{ text: "Xizmatni o'chirish", icon: Trash2, danger: true, run: () => { setStep(3); setAsking(true); } }]} /> : undefined}>
      <ol className="mb-[14px] grid grid-cols-3">
        {steps.map((text, index) => {
          const number = index + 1;
          const done = number < step;
          return (
            <li key={text} className="relative flex flex-col items-center gap-[6px]">
              {index ? <span aria-hidden className={cn("absolute right-1/2 top-[17px] h-[2px] w-full -translate-x-[18px]", number <= step ? "bg-[#0060FF]" : "bg-[#dfe5f0]")} /> : null}
              <button type="button" disabled={!product && number > step} onClick={() => (number > 1 && first() ? setError(first()) : setStep(number))} aria-current={number === step ? "step" : undefined} className={cn("relative z-10 grid size-[36px] place-items-center rounded-full border-2 text-[15px] font-semibold", number === step ? "border-[#0060FF] bg-[#0060FF] text-white" : done ? "border-[#0060FF] bg-white text-[#0060FF]" : "border-[#cfd6e4] bg-white text-[#3a4160]")}>{done ? <Check className="size-[17px]" strokeWidth={3} /> : number}</button>
              <span className={cn("text-center text-[13px] leading-[1.25]", number === step ? "font-semibold text-[#0060FF]" : "text-[#3a4160]")}>{text}</span>
            </li>
          );
        })}
      </ol>
      <Card className="p-[16px]">
        {step === 1 ? (
          <>
            <h3 className="mb-[14px] flex items-center gap-[12px] text-[19px] font-bold tracking-[-0.02em]"><span className="grid size-[44px] place-items-center rounded-[12px] bg-[#e8f1ff] text-[#0060FF]"><Tooth className="size-[25px]" /></span><span>Asosiy ma&apos;lumotlar<span className="block text-[13px] font-normal text-[#4a5272]">Xizmat nomi, narxi va davomiyligi</span></span></h3>
            <ServiceFields big draft={draft} set={set} categories={categories} />
            <div className="mt-[16px]"><span className="mb-[8px] block text-[14.5px] font-medium">Holat</span><span className="flex items-center gap-[12px]"><Toggle on={draft.active} set={(active) => set({ active })} name="Faol" /><span className="text-[15px]">Faol (buyurtma qabul qilish mumkin)</span></span></div>
          </>
        ) : step === 2 ? (
          <>
            <h3 className="mb-[4px] text-[19px] font-bold tracking-[-0.02em]">Qo&apos;shimcha sozlamalar</h3>
            {toggle(draft.active, (active) => set({ active }), "Faol", "O'chirilsa, xizmat saytda ko'rinmaydi va unga yozilib bo'lmaydi.")}
            {toggle(draft.online, (online) => set({ online }), "Online yozuvda ko'rsatish", "Bemor saytdan shu xizmatga vaqt tanlab yoziladi.")}
            {toggle(draft.showPrice, (showPrice) => set({ showPrice }), "Narxni bemorga ko'rsatish", "O'chirilsa, saytda «Narxini so'rang» yoziladi.")}
          </>
        ) : (
          <>
            <h3 className="mb-[4px] text-[19px] font-bold tracking-[-0.02em]">Tekshirib oling</h3>
            {line("Xizmat nomi", draft.name.trim() || "—")}
            {line("Kategoriya", category || "—")}
            {line("Narx", draft.price ? cash(Number(draft.price)) : "—")}
            {line("Davomiylik", longTime(draft.minutes))}
            {line("Holat", draft.active ? "Faol" : "O'chirilgan")}
            {line("Saytda", `${draft.online ? "Online yozuv bor" : "Faqat qo'ng'iroq"}, ${draft.showPrice ? "narx ko'rinadi" : "narx yashirin"}`)}
            {draft.description.trim() ? <p className="mt-[10px] rounded-[11px] bg-[#f3f6fb] px-[13px] py-[10px] text-[14.5px]">{draft.description.trim()}</p> : null}
            {product ? (asking ? (
              <div role="alert" className="mt-[14px] rounded-[13px] border border-[#ffd3da] bg-[#fff5f7] p-[13px] text-[14.5px]"><b>{product.name}</b> o&apos;chirilsinmi? Saytdan ham olib tashlanadi.<div className="mt-[10px] flex gap-[10px]"><button type="button" onClick={() => setAsking(false)} className={cn(softBtn, "h-[44px] flex-1")}>Yo&apos;q</button><button type="button" onClick={() => { menu.remove(product.id); toast("success", "Xizmat o'chirildi"); close(); }} className="h-[44px] flex-1 rounded-[11px] bg-[#d61f3a] font-semibold text-white">O&apos;chirish</button></div></div>
            ) : <button type="button" onClick={() => setAsking(true)} className={cn(dangerBtn, "mt-[14px] h-[48px] w-full text-[15px]")}><Trash2 className="size-[19px]" />Xizmatni o&apos;chirish</button>) : null}
          </>
        )}
      </Card>
    </PhoneScreen>
  );
}

/** Xizmatlar: services by category with price and length; the chosen one is edited on the right. */
export function ClinicServices() {
  const cash = useMoney();
  const menu = useMenu();
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const query = (params.get("q") ?? "").trim().toLowerCase();
  const services = menu.products.filter((one) => one.kind !== "mahsulot");
  const names = [...new Set(services.map((one) => one.category.trim() || "Boshqa"))].sort((a, b) => (a === "Boshqa" ? 1 : b === "Boshqa" ? -1 : 0));
  const categories = names.map((name, index) => ({ name, tone: name === "Boshqa" ? 5 : index % 5 }));
  const toneOf = (name: string) => categories.find((one) => one.name === (name.trim() || "Boshqa"))?.tone ?? 0;
  const [tab, setTab] = useState("hammasi");
  const [chosen, setChosen] = useState<string | null>(null);
  const [adding, setAdding] = useState(Boolean(params.get("yangi")));
  const [modal, setModal] = useState(false);
  const [phone, setPhone] = useState<string | "new" | null>(null);
  const found = services.filter((one) => !query || one.name.toLowerCase().includes(query));
  const list = found.filter((one) => tab === "hammasi" || (one.category.trim() || "Boshqa") === tab);
  const open = services.find((one) => one.id === chosen) ?? list[0];
  const priced = services.filter((one) => one.price);
  const average = priced.length ? Math.round(priced.reduce((sum, one) => sum + one.price, 0) / priced.length / 1000) * 1000 : 0;
  const length = services.length ? Math.round(services.reduce((sum, one) => sum + minutesOf(one), 0) / services.length) : 0;
  const pick = (id: string) => { setChosen(id); if (!wide()) { setPhone(id); return; } setModal(!window.matchMedia("(min-width: 1280px)").matches); };
  const add = () => (wide() ? setAdding(true) : setPhone("new"));
  const toggle = (product: Product, active: boolean) => menu.save({ ...product, active });
  return (
    <>
      <PageHead icon={Layers} title="Xizmatlar" sub="Klinikadagi xizmatlar va ularning narxlari">
        <button type="button" onClick={add} className={cn(mainBtn, "h-[52px] px-[24px] text-[16.5px] max-md:hidden")}><Plus className="size-[22px]" /> Yangi xizmat qo&apos;shish</button>
      </PageHead>
      <PhoneSearch />
      <div className="mt-[16px] grid grid-cols-2 gap-[12px] xl:max-w-[1120px] xl:grid-cols-4">
        <Stat icon={Tooth} label="Jami xizmatlar" value={services.length} />
        <Stat icon={LayoutGrid} label="Xizmat kategoriyalari" value={categories.length} />
        <Stat icon={Layers} label="O'rtacha narx" value={average ? cash(average) : "—"} tone="green" />
        <Stat icon={Clock} label="O'rtacha davomiylik" value={length ? `${length} daqiqa` : "—"} tone="violet" />
      </div>
      <div className="mt-[16px] grid gap-[16px] xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <Tabs label="Kategoriyalar" value={tab} set={setTab} items={[["hammasi", `Barchasi (${found.length})`], ...categories.map((one): [string, string, React.ReactElement] => [one.name, `${one.name} (${found.filter((item) => (item.category.trim() || "Boshqa") === one.name).length})`, <CategoryIcon key={one.name} name={one.name} className="size-[16px]" />])]} />
          <Card className="mt-[12px] p-[8px] max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:shadow-none">
            <table className="w-full text-left text-[15px] max-md:hidden">
              <thead><tr className="text-[14.5px] font-semibold [&>th]:px-[12px] [&>th]:py-[14px]"><th className="w-[40px]">#</th><th>Xizmat nomi</th><th>Kategoriya</th><th>Narx</th><th className="max-lg:hidden">Davomiylik</th><th>Holat</th><th className="w-[44px]"><span className="sr-only">Amallar</span></th></tr></thead>
              <tbody>
                {list.map((product, index) => {
                  const tone = COLORS[toneOf(product.category)];
                  return (
                    <tr key={product.id} onClick={() => pick(product.id)} className={cn("cursor-pointer [&>td]:px-[12px] [&>td]:py-[10px] [&>td:first-child]:rounded-l-[12px] [&>td:last-child]:rounded-r-[12px]", open?.id === product.id ? "bg-[#edf3ff]" : "hover:bg-[#f7f9fd]", !product.active && "opacity-60")}>
                      <td>{index + 1}</td>
                      <td><span className="flex items-center gap-[14px]"><span className={cn("grid size-[44px] shrink-0 place-items-center rounded-[12px]", tone[0])}><CategoryIcon name={product.category} className="size-[23px]" /></span><b className="max-w-[230px] font-semibold leading-[1.3]">{product.name}</b></span></td>
                      <td><span className={cn("inline-flex h-[32px] items-center whitespace-nowrap rounded-[9px] px-[12px] text-[14.5px] font-medium", tone[1])}>{product.category.trim() || "Boshqa"}</span></td>
                      <td className="whitespace-nowrap font-semibold">{product.price ? cash(product.price) : "—"}{product.hidePrice ? <span className="block text-[12px] font-normal text-muted">saytda yashirin</span> : null}</td>
                      <td className="whitespace-nowrap max-lg:hidden"><span className="flex items-center gap-[8px]"><Clock className="size-[19px]" strokeWidth={1.8} />{minutesOf(product)} daqiqa</span></td>
                      <td onClick={(event) => event.stopPropagation()}><Toggle on={product.active} set={(on) => toggle(product, on)} name={`${product.name}: faol`} /></td>
                      <td><RowMenu product={product} edit={() => pick(product.id)} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <ul className="space-y-[10px] md:hidden">
              {list.map((product) => {
                const tone = COLORS[toneOf(product.category)];
                return (
                  <li key={product.id}>
                    <button type="button" onClick={() => pick(product.id)} className={cn("flex min-h-[78px] w-full items-center gap-[12px] rounded-[16px] border border-[#eef1f7] bg-white p-[12px] text-left shadow-[0_2px_12px_rgba(20,40,90,.05)] active:bg-[#f2f6ff]", !product.active && "opacity-60")}>
                      <span className={cn("grid size-[50px] shrink-0 place-items-center rounded-[13px]", tone[0])}><CategoryIcon name={product.category} className="size-[26px]" /></span>
                      <span className="min-w-0 flex-1 leading-[1.3]"><b className="block text-[15.5px] font-semibold">{product.name}</b><span className={cn("mt-[5px] inline-flex rounded-[7px] px-[8px] py-[1px] text-[13px] font-medium", tone[1])}>{product.category.trim() || "Boshqa"}</span></span>
                      <span className="shrink-0 text-right leading-[1.35]"><b className="block whitespace-nowrap text-[15.5px] font-semibold">{product.price ? cash(product.price) : "—"}</b><span className="mt-[3px] flex items-center justify-end gap-[5px] text-[13.5px] text-[#2c3350]"><Clock className="size-[15px]" />{minutesOf(product)} daqiqa</span></span>
                      <ChevronRight className="size-[20px] shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
            {!list.length ? <p className="py-[48px] text-center text-[15px] text-muted">{query ? `«${params.get("q")}» bo'yicha xizmat topilmadi.` : "Hali xizmat yo'q. «Yangi xizmat qo'shish» ni bosing."}</p> : null}
          </Card>
        </div>
        {open ? (
          <>
            <aside aria-label="Xizmatni tahrirlash" className="hidden self-start rounded-[18px] border border-[#eef1f7] bg-white p-[20px] shadow-[0_4px_20px_rgba(20,40,90,.05)] xl:sticky xl:top-[88px] xl:block">
              <EditPanel key={open.id} product={open} categories={categories} close={() => setChosen(null)} />
            </aside>
            {modal ? <Modal label="Xizmatni tahrirlash" close={() => setModal(false)} className="p-[20px] md:max-w-[520px]"><EditPanel key={open.id} product={open} categories={categories} close={() => setModal(false)} saved={() => setModal(false)} /></Modal> : null}
          </>
        ) : null}
      </div>
      <button type="button" aria-label="Yangi xizmat qo'shish" onClick={add} className="fixed bottom-[calc(92px+env(safe-area-inset-bottom))] right-[18px] z-30 grid size-[60px] place-items-center rounded-full bg-[#0060FF] text-white shadow-[0_10px_24px_rgba(0,96,255,.4)] md:hidden"><Plus className="size-[30px]" /></button>
      {phone ? <ServiceWizard key={phone} product={phone === "new" ? undefined : services.find((one) => one.id === phone)} categories={categories} start={tab === "hammasi" ? categories[0]?.name ?? "" : tab} close={() => setPhone(null)} /> : null}
      {adding ? <NewService categories={categories} start={tab === "hammasi" ? categories[0]?.name ?? "" : tab} close={() => { setAdding(false); if (params.get("yangi")) router.replace(path, { scroll: false }); }} /> : null}
    </>
  );
}
