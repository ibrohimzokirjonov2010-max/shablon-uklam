"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown, Box as BoxIcon, CalendarDays, Check, Clock, Copy, Eye, EyeOff, FlaskConical, Heart, ImagePlus, Info, Lightbulb, MapPin, Pencil, Percent, Plus, Scissors, Search, Settings, Star, Tag, Trash2, X, Funnel, Sparkles, type LucideIcon } from "lucide-react";
import { Choice, Toggle, digits, spaced, useMenu } from "./food-kit";
import { AddButton, Box, Head, field, mainButton, softButton } from "./salon-admin";
import { Pages } from "./salon-calendar";
import { Sheet, SheetHead } from "./salon-visit";
import { useApp } from "@/lib/data/store";
import { readCategories } from "@/lib/goods";
import { shrinkImage } from "@/lib/image";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useBarber } from "@/lib/family";
import { isoOf, longTime, minutesOf, priceNow, shift, useSalonData } from "@/lib/salon";
import type { Product } from "@/lib/data/types";

const LENGTHS = [15, 30, 45, 60, 75, 90, 105, 120, 150, 180, 240, 300];
const offOf = (product: Product) => (product.salePrice && product.price > product.salePrice ? Math.round((1 - product.salePrice / product.price) * 100) : 0);
const cut = (price: number, percent: number) => (percent > 0 && percent < 100 ? Math.round((price * (100 - percent)) / 100_000) * 1000 || undefined : undefined);
const kindOf = (product: Product) => (product.kind === "mahsulot" ? "Mahsulot" : "Xizmat");

function Must({ text, hint, children, className }: { text: string; hint?: string; children: React.ReactNode; className?: string }) {
  return <div className={className}><div className="mb-[7px] text-[15px] font-medium tracking-[-0.02em]">{text}{hint ? <span className="font-normal text-muted"> {hint}</span> : <span className="text-[#e11d2e]"> *</span>}</div>{children}</div>;
}
function Part({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return <h3 className="flex items-center gap-[12px] text-[17.5px] font-semibold tracking-[-0.03em]"><Icon className="size-[22px] text-[#a3208d]" strokeWidth={1.9} />{text}</h3>;
}

function ServiceDialog({ product, fresh, categories, close }: { product: Product; fresh: boolean; categories: string[]; close: () => void }) {
  const { toast } = useApp();
  const menu = useMenu();
  const { masters, salon, write } = useSalonData();
  const [draft, setDraft] = useState(product);
  const [percent, setPercent] = useState(offOf(product));
  const [own, setOwn] = useState(!categories.length);
  const [room, setRoom] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const goods = draft.kind === "mahsulot";
  const set = (patch: Partial<Product>) => { setDraft((old) => ({ ...old, ...patch })); setError(""); };
  const pictures = [draft.image, ...(draft.images ?? [])].filter(Boolean);
  const now = cut(draft.price, percent);
  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try { const image = await shrinkImage(file, 700); setDraft((old) => (old.image ? { ...old, images: [...(old.images ?? []), image].slice(0, 4) } : { ...old, image })); setError(""); } catch { setError("Bu rasm ochilmadi. PNG yoki JPG tanlang"); }
    setBusy(false);
  };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.name.trim()) { setError(goods ? "Mahsulot nomini yozing" : "Xizmat nomini yozing"); return; }
    if (!draft.category.trim()) { setError("Kategoriyani tanlang"); return; }
    if (menu.products.some((one) => one.id !== draft.id && one.name.trim().toLowerCase() === draft.name.trim().toLowerCase())) { setError("Bu nom bilan xizmat yoki mahsulot allaqachon bor"); return; }
    menu.save({ ...draft, name: draft.name.trim(), category: draft.category.trim(), salePrice: now, image: draft.image || "/design/st/blank.svg", masters: draft.masters?.filter((id) => masters.some((one) => one.id === id)) });
    toast("success", fresh ? `${draft.name.trim()} qo'shildi` : "Saqlandi");
    close();
  };
  const line = (Icon: LucideIcon, title: string, text: string, on: boolean, change: (on: boolean) => void) => <div className="flex items-center gap-[18px]"><Icon className="size-[24px] shrink-0 text-[#a3208d]" strokeWidth={1.8} /><span className="flex-1 leading-[1.4]"><b className="block text-[15.5px] font-medium">{title}</b><span className="text-[14px] text-muted">{text}</span></span><Toggle on={on} set={change} title="" name={title} /></div>;
  const select = "h-[46px]";
  return (
    <Sheet label={fresh ? (goods ? "Mahsulot qo'shish" : "Xizmat qo'shish") : "Tahrirlash"} close={close} className="md:max-w-[1010px]">
      <form noValidate onSubmit={save}>
        <div className="p-[20px] pb-[14px]"><SheetHead icon={goods ? FlaskConical : Scissors} title={fresh ? (goods ? "Mahsulot qo'shish" : "Xizmat qo'shish") : draft.name} sub={fresh ? (goods ? "Yangi mahsulot qo'shing va uni saytingizda ko'rsating." : "Yangi xizmat qo'shing va uni saytingizda ko'rsating.") : "O'zgartirishlar saqlangach saytga chiqariladi."} close={close} /></div>
        <div className="grid gap-[20px] px-[20px] pb-[20px] lg:grid-cols-[1fr_325px]">
          <div className="space-y-[16px]">
            <section className="rounded-[16px] border border-[#f7eaf6] bg-white p-[22px] shadow-[0_2px_14px_rgba(150,60,140,.05)] max-md:p-[14px]">
              <Part icon={Info} text="Asosiy ma'lumotlar" />
              <div className="mt-[12px] grid gap-x-[20px] gap-y-[14px] sm:grid-cols-[1.15fr_1fr]">
                <Must text={goods ? "Mahsulot nomi" : "Xizmat nomi"}><input name="nom" aria-label="Nomi" maxLength={120} placeholder={goods ? "Masalan: Soch niqobi" : "Masalan: Soch bo'yash"} value={draft.name} onChange={(event) => set({ name: event.target.value })} className={cn(field, select)} /></Must>
                <Must text="Kategoriya">{own ? <span className="relative block"><input name="kategoriya" aria-label="Kategoriya" maxLength={60} autoFocus={categories.length > 0} placeholder="Yangi kategoriya nomi" value={draft.category} onChange={(event) => set({ category: event.target.value })} className={cn(field, select)} />{categories.length ? <button type="button" aria-label="Ro'yxatdan tanlash" onClick={() => { setOwn(false); set({ category: categories[0] }); }} className="absolute right-2 top-[7px] grid size-[32px] place-items-center"><X className="size-4" /></button> : null}</span> : <Choice label="Kategoriya" value={draft.category} set={(category) => { if (category === "+") { setOwn(true); set({ category: "" }); } else set({ category }); }} options={[...[...new Set([draft.category, ...categories])].filter(Boolean).map((one) => [one, one] as const), ["+", "+ Yangi kategoriya"]]} className={select} />}</Must>
                <Must text="Qisqa tavsif" hint="(ixtiyoriy)" className="sm:col-span-2"><textarea name="tavsif" aria-label="Tavsif" maxLength={160} value={draft.description} onChange={(event) => set({ description: event.target.value })} className={cn(field, "block h-[66px] resize-none py-2.5")} /><span className="mt-1 block text-right text-[13.5px] text-muted">{draft.description.length} / 160</span></Must>
              </div>
              <div className="mt-[14px] border-t border-[#f7eaf6] pt-[18px]"><Part icon={Tag} text={goods ? "Narx" : "Narx va vaqt"} /></div>
              <div className="mt-[12px] grid items-end gap-[20px] sm:grid-cols-[1.15fr_1fr_1.05fr]">
                <Must text="Narx" hint="(bo'sh: kelishiladi)"><span className={cn(field, select, "flex items-center gap-2")}><input name="narx" aria-label="Narx" inputMode="numeric" placeholder="0" value={spaced(draft.price)} onChange={(event) => set({ price: digits(event.target.value) })} className="w-full min-w-0 bg-transparent outline-none" /><span className="border-l border-[#f0dfee] pl-3">so&apos;m</span></span></Must>
                <Must text="Chegirma" hint="(ixtiyoriy)"><span className={cn(field, select, "flex items-center gap-3")}><span className="border-r border-[#f0dfee] pr-3 text-muted">%</span><input name="chegirma" aria-label="Chegirma foizi" inputMode="numeric" placeholder="0" value={percent || ""} onChange={(event) => { setPercent(Math.min(90, digits(event.target.value))); setError(""); }} className="w-full min-w-0 bg-transparent outline-none" /></span></Must>
                <div className="rounded-[11px] bg-[#fde6f7] px-3 py-[10px] text-center leading-[1.4]"><span className="block text-[13.5px] text-[#7a1268]">{now ? "Chegirmadan keyingi narx" : "Saytdagi narx"}</span><b data-now className="text-[19px] font-bold tracking-[-0.03em] text-[#9c1c86]">{draft.price ? som(now ?? draft.price) : "Kelishiladi"}</b></div>
              </div>
              {goods ? null : <div className="mt-[14px] grid gap-[20px] sm:grid-cols-[1fr_1.35fr]"><Must text="Davomiyligi"><Choice label="Davomiyligi" icon={Clock} value={String(minutesOf(draft))} set={(value) => set({ minutes: Number(value) })} options={LENGTHS.map((one) => [String(one), longTime(one)] as const)} className={select} /></Must><Must text="Oraliq" hint="(keyingi mijozgacha)"><Choice label="Oraliq" icon={Clock} value={String(draft.gap ?? 0)} set={(value) => set({ gap: Number(value) || undefined })} options={[0, 5, 10, 15, 20, 30].map((one) => [String(one), one ? longTime(one) : "Oraliqsiz"] as const)} className={select} /></Must></div>}
              <div className="mt-[18px] border-t border-[#f7eaf6] pt-[18px]"><Part icon={Settings} text="Qo'shimcha sozlamalar" /></div>
              {goods ? null : (
                <div className="mt-[12px] grid gap-[20px] sm:grid-cols-[1.15fr_1fr]">
                  <Must text="Usta(lar)" hint={masters.length ? "(bo'sh: hammasi)" : ""}><div className="flex min-h-[46px] flex-wrap items-center gap-[7px]">{masters.map((one) => { const on = draft.masters?.includes(one.id) ?? false; return <button key={one.id} type="button" aria-pressed={on} onClick={() => set({ masters: on ? draft.masters!.filter((id) => id !== one.id) : [...(draft.masters ?? []), one.id] })} className={cn("flex h-[38px] items-center gap-1.5 rounded-full border px-3.5 text-[14.5px] font-medium", on ? "border-[#a3208d] bg-[#fbe1f6] text-[#9c1c86]" : "border-[#eedcec]")}>{on ? <Check className="size-4" /> : null}{one.name}</button>; })}{!masters.length ? <span className="text-[14.5px] text-muted">Ustalar Sozlamalarda qo&apos;shiladi</span> : null}</div></Must>
                  <Must text="Xona / Joy" hint="(ixtiyoriy)">{room === null ? <Choice label="Xona" icon={MapPin} value={draft.room ?? ""} set={(value) => { if (value === "+") setRoom(""); else set({ room: value || undefined }); }} options={[["", "Belgilanmagan"], ...[...new Set([...(draft.room ? [draft.room] : []), ...salon.rooms])].map((one) => [one, one] as const), ["+", "+ Yangi xona"]]} className={select} /> : <span className="flex gap-2"><input autoFocus aria-label="Yangi xona" maxLength={40} placeholder="Masalan: Asosiy zal" value={room} onChange={(event) => setRoom(event.target.value)} className={cn(field, select)} /><button type="button" onClick={() => { const name = room.trim(); if (name) { write({ rooms: [...new Set([...salon.rooms, name])] }); set({ room: name }); } setRoom(null); }} className={cn(mainButton, select, "px-3")} aria-label="Xonani saqlash"><Check className="size-5" /></button></span>}</Must>
                </div>
              )}
              <div className="mt-[18px] space-y-[16px]">
                {line(Eye, "Saytda ko'rsatish", goods ? "Mahsulot mijozlarga ko'rinadi." : "Xizmat mijozlarga ko'rinadi.", draft.active, (active) => set({ active }))}
                {goods ? null : line(CalendarDays, "Onlayn yozilishni yoqish", "Mijozlar bu xizmatga sayt orqali yozila oladi.", !draft.offline, (on) => set({ offline: on ? undefined : true }))}
                {line(Star, goods ? "Tavsiya etilgan mahsulot" : "Tavsiya etilgan xizmat", "Saytda ro'yxatning boshida turadi.", Boolean(draft.featured), (featured) => set({ featured: featured || undefined }))}
                {line(Sparkles, goods ? "Yangi mahsulot" : "Yangi xizmat", "«Yangi» belgisi bilan ko'rsatiladi (7 kun).", Boolean(draft.newTill && draft.newTill >= isoOf(new Date())), (on) => set({ newTill: on ? shift(isoOf(new Date()), 7) : undefined }))}
              </div>
            </section>
            <section className="rounded-[16px] border border-[#f7eaf6] bg-white p-[22px] shadow-[0_2px_14px_rgba(150,60,140,.05)] max-md:p-[14px]">
              <Part icon={ImagePlus} text={goods ? "Mahsulot rasmi" : "Xizmat rasmi"} />
              <div className="mt-[12px] flex flex-wrap gap-[14px]">
                <label className="grid h-[86px] w-[160px] cursor-pointer place-items-center content-center rounded-[12px] border border-[#f3dcef] bg-[#fdeefb] text-center focus-within:ring-2 focus-within:ring-[#a3208d]"><ImagePlus className="size-[22px] text-[#a3208d]" /><b className="text-[15px] font-semibold text-[#9c1c86]">{busy ? "Yuklanmoqda..." : "Rasm yuklash"}</b><span className="text-[12.5px] text-muted">JPG, PNG, WebP</span><input type="file" accept="image/*" aria-label="Rasm yuklash" className="sr-only" onChange={(event) => { void upload(event.target.files?.[0]); event.target.value = ""; }} /></label>
                {pictures.map((one, index) => <span key={index} className="relative size-[80px]"><button type="button" aria-label={index ? "Asosiy rasm qilish" : "Asosiy rasm"} onClick={() => { const rest = pictures.filter((_, at) => at !== index); set({ image: one, images: rest }); }} className={cn("size-full overflow-hidden rounded-[10px]", !index && "ring-2 ring-[#a3208d] ring-offset-2")}><img src={one} alt="" className="size-full object-cover" /></button>{!index ? <span className="absolute -right-2 -top-2 grid size-[22px] place-items-center rounded-full bg-[#9c1c86] text-white"><Check className="size-[14px]" strokeWidth={3} /></span> : <button type="button" aria-label="Rasmni olib tashlash" onClick={() => set({ images: pictures.slice(1).filter((_, at) => at !== index - 1) })} className="absolute -right-2 -top-2 grid size-[24px] place-items-center rounded-full bg-white shadow"><X className="size-[14px]" /></button>}</span>)}
              </div>
            </section>
          </div>
          <div className="space-y-[16px]">
            <section className="overflow-hidden rounded-[16px] border border-[#f7eaf6] bg-white"><h3 className="flex h-[58px] items-center gap-[11px] bg-[#fbeaf9] px-[16px] text-[16px] font-semibold tracking-[-0.02em]"><Eye className="size-[21px] text-[#a3208d]" /> Saytda ko&apos;rinishi</h3>
              <div className="p-[16px]"><div className="relative h-[195px] overflow-hidden rounded-[12px] bg-[#fbeef9]">{draft.image ? <img src={draft.image} alt="" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-[14.5px] text-muted">Rasm shu yerda chiqadi</span>}<span className="absolute right-[12px] top-[12px] grid size-[36px] place-items-center rounded-full bg-white text-[#a3208d]"><Heart className="size-[19px]" /></span>{draft.newTill ? <span className="absolute left-[12px] top-[12px] rounded-full bg-[#9c1c86] px-3 py-1 text-[13px] font-semibold text-white">Yangi</span> : null}</div>
                <span className="mt-[14px] inline-flex h-[28px] items-center gap-[7px] rounded-full bg-[#fbe1f6] px-[11px] text-[13.5px] text-[#7a1268]">{goods ? <FlaskConical className="size-[14px]" /> : <Scissors className="size-[14px]" />}{draft.category || "Kategoriya"}</span>
                <b className="mt-[9px] block text-[20px] font-bold leading-[1.25] tracking-[-0.035em]">{draft.name || (goods ? "Mahsulot nomi" : "Xizmat nomi")}</b><p className="mt-[5px] text-[15px] leading-[1.45] text-muted">{draft.description || "Qisqa tavsif"}</p>
                <div className="mt-[14px] flex items-center justify-between gap-2">{goods ? <span /> : <span className="flex items-center gap-[10px] text-[15px]"><Clock className="size-[18px]" />{longTime(minutesOf(draft))}</span>}<span className="text-right leading-[1.35]">{now ? <s className="block text-[14.5px] text-muted">{som(draft.price)}</s> : null}<b className="text-[18px] font-bold text-[#9c1c86]">{draft.price ? som(now ?? draft.price) : "Kelishiladi"}</b></span></div>
                <span className={cn(mainButton, "mt-[16px] h-[48px] text-[15.5px]")}><CalendarDays className="size-[19px]" /> {goods ? "Buyurtma" : draft.offline ? "Qo'ng'iroq qilish" : "Onlayn yozilish"}</span></div></section>
            <section className="rounded-[16px] border border-[#f7eaf6] bg-white p-[18px]"><h3 className="flex items-center gap-[12px] text-[16.5px] font-semibold"><Lightbulb className="size-[22px] text-[#f5a300]" /> Tezkor maslahatlar</h3><ul className="mt-[12px] space-y-[11px] text-[14.5px] leading-[1.4]">{["Nomini aniq va qisqa yozing.", "Sifatli va yorqin rasm yuklang.", ...(goods ? ["Hajmini nomiga qo'shing: 250 ml."] : ["Davomiylikni real vaqtga mos kiriting.", "Mijozlarga onlayn yozilish imkonini bering."])].map((text) => <li key={text} className="flex gap-[12px]"><Check className="mt-[1px] size-[18px] shrink-0 text-[#2c3054]" />{text}</li>)}</ul></section>
          </div>
        </div>
        {error ? <p role="alert" className="mx-[20px] mb-[14px] rounded-[12px] bg-[#ffe3e8] px-4 py-3 text-[15px] font-semibold text-[#a8122a]">{error}</p> : null}
        <footer className="sticky bottom-0 md:-bottom-6 flex justify-end gap-[16px] border-t border-[#f7eaf6] bg-[#fffaff] px-[26px] py-[18px] max-md:px-[16px] md:rounded-b-[22px]"><button type="button" onClick={close} className={cn(softButton, "h-[52px] px-[28px] text-[16px] max-md:flex-1")}>Bekor qilish</button><button type="submit" data-save disabled={busy} className={cn(mainButton, "h-[52px] px-[26px] text-[16px] max-md:flex-1")}>{fresh ? <Plus className="size-[20px]" /> : <Check className="size-[20px]" />}{fresh ? (goods ? "Mahsulotni qo'shish" : "Xizmatni qo'shish") : "Saqlash"}</button></footer>
      </form>
    </Sheet>
  );
}

const PER = 8;

/** Services and goods of the salon in one table. */
export function SalonServices() {
  const barber = useBarber();
  const { toast, sections } = useApp();
  const menu = useMenu();
  const { services, goods, products } = useSalonData();
  const path = usePathname();
  const router = useRouter();
  const asked = useSearchParams().get("yangi") === "1";
  const [side, setSide] = useState<"xizmat" | "mahsulot">("xizmat");
  const [tab, setTab] = useState("");
  const [text, setText] = useState("");
  const [filter, setFilter] = useState(false);
  const [state, setState] = useState("");
  const [sort, setSort] = useState<{ key: "name" | "time" | "price" | "state"; down: boolean } | null>(null);
  const [marks, setMarks] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<{ product: Product; fresh: boolean } | null>(null);
  const [bulk, setBulk] = useState<"narx" | "chegirma" | null>(null);
  const [amount, setAmount] = useState("");
  const all = side === "xizmat" ? services : goods;
  const categories = [...new Set(all.map((one) => one.category.trim() || "Boshqa"))];
  const names = [...new Set([...readCategories(sections).map((one) => one.title), ...products.map((one) => one.category.trim())])].filter(Boolean);
  const blank = (): Product => ({ id: menu.newId("p"), name: "", sku: "", category: side === "xizmat" ? (names[0] ?? "") : (goods[0]?.category ?? "Parvarish mahsulotlari"), price: 0, stock: 1, active: true, image: "", description: "", sizes: [], colors: [], ...(side === "mahsulot" ? { kind: "mahsulot" as const } : { minutes: 60 }) });
  const [first] = useState(blank);
  const editing = form ?? (asked ? { product: first, fresh: true } : null);
  const close = () => { setForm(null); if (asked) router.replace(path); };
  const word = text.trim().toLowerCase();
  const list = all.filter((one) => (!tab || (one.category.trim() || "Boshqa") === tab) && (!word || one.name.toLowerCase().includes(word)) && (!state || (state === "faol" ? one.active : state === "yashirin" ? !one.active : offOf(one) > 0)));
  if (sort) list.sort((a, b) => (sort.down ? -1 : 1) * (sort.key === "name" ? a.name.localeCompare(b.name) : sort.key === "time" ? minutesOf(a) - minutesOf(b) : sort.key === "price" ? priceNow(a) - priceNow(b) : Number(b.active) - Number(a.active)));
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const at = Math.min(page, pages);
  const shown = list.slice((at - 1) * PER, at * PER);
  const picked = all.filter((one) => marks.includes(one.id));
  const code = (product: Product) => `${product.kind === "mahsulot" ? "MAH" : "XIZ"}-${String((product.kind === "mahsulot" ? goods : services).indexOf(product) + 1).padStart(3, "0")}`;
  const head = (label: string, key: "name" | "time" | "price" | "state") => <button type="button" onClick={() => setSort({ key, down: sort?.key === key ? !sort.down : false })} className="flex items-center gap-[8px] whitespace-nowrap font-semibold">{label} <ArrowUpDown className="size-[15px]" /></button>;
  const copy = (product: Product) => { const name = `${product.name} (nusxa)`; menu.save({ ...product, id: menu.newId("p"), name, active: false }); toast("success", "Nusxa olindi, hozircha yashirin"); };
  const drop = (list: Product[]) => { if (!window.confirm(list.length > 1 ? `${list.length} ta o'chirilsinmi?` : `«${list[0].name}» o'chirilsinmi?`)) return; for (const one of list) menu.remove(one.id); setMarks([]); toast("success", "O'chirildi"); };
  const apply = () => {
    const value = digits(amount);
    for (const one of picked) {
      if (bulk === "chegirma") menu.save({ ...one, salePrice: cut(one.price, Math.min(90, value)) });
      else if (one.price) { const price = Math.max(0, Math.round((one.price * (100 + (amount.trim().startsWith("-") ? -Math.min(90, value) : Math.min(300, value)))) / 100_000) * 1000); menu.save({ ...one, price, salePrice: cut(price, offOf(one)) }); }
    }
    toast("success", `${picked.length} ta yangilandi`);
    setBulk(null); setAmount("");
  };
  const act = "grid size-[36px] place-items-center rounded-[9px] hover:bg-[#fbe9f8]";
  const choose = (next: "xizmat" | "mahsulot") => { setSide(next); setTab(""); setPage(1); setMarks([]); };
  return (
    <>
      <Head icon={Scissors} title="Xizmatlar" action={<AddButton label={side === "xizmat" ? "Xizmat qo'shish" : "Mahsulot qo'shish"} onClick={() => setForm({ product: blank(), fresh: true })} />} />
      <div className="mt-[16px] grid grid-cols-2 gap-[18px] max-md:gap-[10px]">{([["xizmat", `Xizmatlar (${services.length})`, barber ? "Soch, soqol va boshqa xizmatlar" : "Soch, yuz, tirnoq va boshqa xizmatlar", Scissors], ["mahsulot", `Mahsulotlar (${goods.length})`, barber ? "Soch va soqol parvarishi mahsulotlari" : "Parvarish va go'zallik mahsulotlari", FlaskConical]] as const).map(([key, title, sub, Icon]) => <button key={key} type="button" data-side={key} aria-pressed={side === key} onClick={() => choose(key)} className={cn("flex min-h-[74px] items-center gap-[24px] rounded-[14px] border px-[34px] text-left max-md:gap-[12px] max-md:px-[14px]", side === key ? "border-[#d676c6] bg-[linear-gradient(90deg,#fbe1f6,#fdeefb)]" : "border-[#f7eaf6] bg-white")}><Icon className={cn("size-[35px] shrink-0 max-md:size-[27px]", side === key ? "text-[#9c1c86]" : "text-[#4a4f73]")} strokeWidth={1.7} /><span className="leading-[1.4]"><b className={cn("block text-[19px] font-bold tracking-[-0.03em] max-md:text-[16.5px]", side === key ? "text-[#9c1c86]" : "text-ink")}>{title}</b><span className="text-[15px] text-[#4a4f73] max-md:hidden">{sub}</span></span></button>)}</div>
      <div className="mt-[18px] flex flex-wrap items-center gap-[14px] max-md:gap-[10px]">
        <div className="side-scroll flex min-w-0 flex-1 gap-[14px] overflow-x-auto max-md:w-full max-md:flex-none">{["", ...categories].map((one) => <button key={one} type="button" data-tab={one || "Barchasi"} aria-pressed={tab === one} onClick={() => { setTab(one); setPage(1); }} className={cn("flex h-[42px] shrink-0 items-center gap-[10px] rounded-[12px] px-[19px] text-[15.5px] font-medium tracking-[-0.02em]", tab === one ? "bg-[linear-gradient(90deg,#b03a9d,#8c1478)] text-white" : "border border-[#f3e2f1] bg-white text-ink")}>{one ? <BoxIcon className="size-[17px]" strokeWidth={1.8} /> : null}{one || "Barchasi"} ({one ? all.filter((item) => (item.category.trim() || "Boshqa") === one).length : all.length})</button>)}</div>
        <label className="relative w-[250px] max-md:flex-1"><Search className="absolute left-[14px] top-[11px] size-[19px] text-muted" /><input aria-label="Xizmat qidirish" placeholder="Nomi bo'yicha qidirish..." value={text} onChange={(event) => { setText(event.target.value); setPage(1); }} className={cn(field, "h-[42px] pl-[42px] text-[15px]")} /></label>
        <button type="button" aria-expanded={filter} onClick={() => setFilter(!filter)} className={cn(softButton, "h-[42px] px-[19px] text-[15.5px]", state && "!border-[#a3208d]")}><Funnel className="size-[18px] text-[#a3208d]" /> Filtr</button>
      </div>
      {filter ? <div className="mt-[12px] flex flex-wrap gap-2">{[["", "Hammasi"], ["faol", "Faol"], ["yashirin", "Yashirin"], ["chegirma", "Chegirmadagi"]].map(([key, label]) => <button key={label} type="button" aria-pressed={state === key} onClick={() => { setState(key); setPage(1); }} className={cn("h-[36px] rounded-full px-4 text-[14.5px] font-medium", state === key ? "bg-[#9c1c86] text-white" : "bg-[#fbe9f8] text-ink")}>{label}</button>)}</div> : null}
      <Box className="mt-[18px] p-0">
        <div className="overflow-x-auto"><table className="w-full text-left text-[15.5px] text-ink">
          <thead className="max-md:hidden"><tr className="h-[48px] bg-[#fceffa] text-[15px] [&>th]:px-[12px]"><th className="w-[52px] rounded-tl-[16px] !pl-[18px]"><input type="checkbox" aria-label="Hammasini tanlash" checked={shown.length > 0 && shown.every((one) => marks.includes(one.id))} onChange={(event) => setMarks(event.target.checked ? [...new Set([...marks, ...shown.map((one) => one.id)])] : marks.filter((id) => !shown.some((one) => one.id === id)))} className="size-[18px] accent-[#9c1c86]" /></th><th>{head("Nomi", "name")}</th><th className="font-semibold">Turi</th><th>{side === "xizmat" ? head("Davomiyligi", "time") : <span className="font-semibold">Kategoriya</span>}</th><th>{head("Narx", "price")}</th><th className="font-semibold">Chegirma</th><th>{head("Holat", "state")}</th><th className="rounded-tr-[16px] text-center font-semibold">Amallar</th></tr></thead>
          <tbody className="divide-y divide-[#f9eff8]">{shown.map((one) => { const off = offOf(one); return (
            <tr key={one.id} data-service={one.name} className="h-[59px] hover:bg-[#fef8fe] [&>td]:px-[12px] max-md:[&>td]:px-[8px]">
              <td className="!pl-[18px]"><input type="checkbox" aria-label={`${one.name}: tanlash`} checked={marks.includes(one.id)} onChange={(event) => setMarks(event.target.checked ? [...marks, one.id] : marks.filter((id) => id !== one.id))} className="size-[18px] accent-[#9c1c86]" /></td>
              <td><button type="button" onClick={() => setForm({ product: one, fresh: false })} className="flex items-center gap-[19px] text-left max-md:gap-[11px]">{one.image ? <img src={one.image} alt="" className="h-[50px] w-[67px] shrink-0 rounded-[9px] bg-[#fbeef9] object-cover" /> : <span aria-hidden className="grid h-[50px] w-[67px] shrink-0 place-items-center rounded-[9px] bg-[#fbeef9] text-[#b03a9d]"><Scissors className="size-[22px]" strokeWidth={1.7} /></span>}<span className="leading-[1.4]"><b className="block font-medium tracking-[-0.02em]">{one.name}{one.featured ? <Star className="ml-2 inline size-[15px] text-[#f5a300]" fill="currentColor" /> : null}</b><span className="text-[13.5px] text-muted"><span className="max-md:hidden">{code(one)}</span><span className="md:hidden">{one.price ? som(priceNow(one)) : "Kelishiladi"}{one.kind === "mahsulot" ? "" : ` · ${longTime(minutesOf(one))}`}</span></span></span></button></td>
              <td className="max-md:hidden"><span className="inline-flex h-[30px] items-center gap-[8px] rounded-[9px] bg-[#fdeafa] px-[11px] text-[14.5px] text-[#7a1268]">{one.kind === "mahsulot" ? <FlaskConical className="size-[16px]" /> : <Scissors className="size-[16px]" />}{kindOf(one)}</span></td>
              <td className="whitespace-nowrap max-md:hidden">{one.kind === "mahsulot" ? one.category : <><Clock className="mr-[10px] inline size-[19px]" strokeWidth={1.8} />{longTime(minutesOf(one))}</>}</td>
              <td className="whitespace-nowrap font-medium max-md:hidden">{one.price ? som(one.price) : "Kelishiladi"}</td>
              <td className="max-md:hidden">{off ? <span className="rounded-[9px] bg-[#ffe3ec] px-[12px] py-[5px] text-[14.5px] font-medium text-[#d3152f]">-{off}%</span> : "–"}</td>
              <td><span className="flex items-center gap-[14px]"><Toggle on={one.active} set={(active) => menu.save({ ...one, active })} title="" name={`${one.name}: saytda`} /><span className={cn("inline-flex items-center gap-1.5 rounded-[9px] px-[12px] py-[5px] text-[14.5px] font-medium max-md:hidden", one.active ? "bg-[#e0f7e3] text-[#0f7a28]" : "bg-[#f3eef5] text-ink")}>{one.active ? "Faol" : <><EyeOff className="size-[15px]" /> Yashirin</>}</span></span></td>
              <td><span className="flex justify-center gap-[4px]"><button type="button" aria-label={`${one.name}: tahrirlash`} onClick={() => setForm({ product: one, fresh: false })} className={act}><Pencil className="size-[19px]" strokeWidth={1.8} /></button><button type="button" aria-label={`${one.name}: nusxa olish`} onClick={() => copy(one)} className={cn(act, "max-md:hidden")}><Copy className="size-[19px]" strokeWidth={1.8} /></button><button type="button" aria-label={`${one.name}: o'chirish`} onClick={() => drop([one])} className={cn(act, "max-md:hidden")}><Trash2 className="size-[19px]" strokeWidth={1.8} /></button></span></td>
            </tr>); })}</tbody>
        </table></div>
        {!shown.length ? <p className="py-16 text-center text-[16px] text-muted">{all.length ? "Mos kelmadi. Filtrni o'zgartiring." : side === "xizmat" ? "Hali xizmat yo'q. Birinchisini qo'shing." : "Hali mahsulot yo'q. Niqob, krem yoki shampun sotsangiz, shu yerga qo'shing."}</p> : null}
        <div className="flex flex-wrap items-center gap-[16px] border-t border-[#f9eff8] px-[18px] py-[18px] text-[14.5px] max-md:gap-[9px] max-md:px-[12px]">
          {picked.length ? <>
          <span className="mr-2 whitespace-nowrap font-medium text-ink" role="status">{picked.length} ta tanlandi</span>
          <button type="button" disabled={!picked.length} onClick={() => setBulk(bulk === "narx" ? null : "narx")} className={cn(softButton, "h-[45px] px-[18px] !font-medium disabled:opacity-50")}><Tag className="size-[18px]" /> Narxni o&apos;zgartirish</button>
          <button type="button" disabled={!picked.length} onClick={() => setBulk(bulk === "chegirma" ? null : "chegirma")} className={cn(softButton, "h-[45px] px-[18px] !font-medium disabled:opacity-50")}><Percent className="size-[18px]" /> Chegirma qo&apos;llash</button>
          <button type="button" disabled={!picked.length} onClick={() => { const on = picked.some((one) => !one.active); for (const one of picked) menu.save({ ...one, active: on }); toast("success", on ? "Saytda ko'rinadi" : "Yashirildi"); }} className={cn(softButton, "h-[45px] px-[18px] !font-medium disabled:opacity-50")}><Eye className="size-[18px]" /> Holatni o&apos;zgartirish</button>
          <button type="button" disabled={!picked.length} onClick={() => drop(picked)} className="flex h-[45px] items-center gap-2.5 rounded-[11px] border border-[#fbcdda] bg-[#ffeaf1] px-[18px] font-semibold text-[#c4124a] disabled:opacity-50"><Trash2 className="size-[18px]" /> O&apos;chirish</button>
          </> : <span className="text-muted">Jami: <b className="text-ink">{all.length} ta</b></span>}
          {bulk && picked.length ? <form onSubmit={(event) => { event.preventDefault(); apply(); }} className="flex items-center gap-2"><input autoFocus aria-label={bulk === "narx" ? "Narx o'zgarishi, foiz" : "Chegirma, foiz"} placeholder={bulk === "narx" ? "+10 yoki -5" : "15 (0: olib tashlash)"} value={amount} onChange={(event) => setAmount(event.target.value)} className={cn(field, "h-[45px] w-[170px]")} /><span>%</span><button type="submit" disabled={!amount.trim()} className={cn(mainButton, "h-[45px] px-4")}><Check className="size-5" /> Qo&apos;llash</button></form> : null}
          {pages > 1 ? <span className="ml-auto [&>div]:mt-0"><Pages at={at} pages={pages} set={setPage} total="" /></span> : null}
        </div>
      </Box>
      {editing ? <ServiceDialog key={editing.product.id} product={editing.product} fresh={editing.fresh} categories={names} close={close} /> : null}
    </>
  );
}
