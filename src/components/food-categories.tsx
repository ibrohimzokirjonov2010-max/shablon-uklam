"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Ban, Check, ChevronDown, ChevronRight, ChevronUp, Eye, EyeOff, Hamburger, Image as ImageIcon, Layers, LayoutGrid, List, Monitor, MoreHorizontal, Pencil, Plus, Search, Settings, Trash2 } from "lucide-react";
import { Card, FoodHead, Tile, Title } from "./food-admin";
import { BackHead, Stepper, Choice, Field, Page, Toggle, box, digits, plainButton, redButton, useMenu } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { ICONS, iconOf, type Category } from "@/lib/goods";
import { shrinkImage } from "@/lib/image";
import { cn } from "@/lib/cn";

const BLANK = "/design/st/blank.svg";
const SAMPLES = [["burger", "Burger"], ["pizza", "Pitsa"], ["lavash", "Lavash"], ["hotdog", "Hot-dog"], ["fri", "Fri"], ["cola", "Ichimlik"], ["desert", "Desert"], ["aksiya", "Aksiya"]].map(([file, label]) => ({ label, image: `/design/food/c-${file}.jpg` }));

/** A category while it is being written; `old` is the saved one, if any. */
function useCategory(old?: Category) {
  const menu = useMenu();
  const { toast } = useApp();
  const at = old ? menu.list.findIndex((item) => item.title === old.title) : -1;
  const last = menu.list.length + (old ? 0 : 1);
  const [draft, setDraft] = useState<Category>(old ?? { title: "", image: "" });
  const [place, setPlace] = useState(at < 0 ? last : at + 1);
  const patch = (next: Partial<Category>) => setDraft((now) => ({ ...now, ...next }));
  const load = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    const image = await shrinkImage(file, 600).catch(() => "");
    if (image) patch({ image });
    else toast("error", "Rasm ochilmadi. JPG, PNG yoki WebP tanlang");
  };
  const save = (hidden = draft.hidden) => {
    const title = draft.title.trim();
    if (!title) { toast("error", "Kategoriya nomini yozing"); return false; }
    if (menu.list.some((item, index) => index !== at && item.title.toLowerCase() === title.toLowerCase())) { toast("error", "Bunday kategoriya bor"); return false; }
    if (!draft.image) { toast("error", "Rasm yuklang yoki namunadan tanlang"); return false; }
    const rest = menu.list.filter((_, index) => index !== at);
    rest.splice(Math.min(Math.max(place, 1), last) - 1, 0, { ...draft, title, text: draft.text?.trim() || undefined, hidden });
    // A new name follows the dishes.
    if (old && old.title !== title) menu.of(old.title).forEach((product) => menu.save({ ...product, category: title }));
    menu.saveCategories(rest);
    return true;
  };
  return { draft, patch, place, setPlace: (value: number) => setPlace(Math.min(value, last)), last, load, save };
}
type Draft = ReturnType<typeof useCategory>;

function Place({ form }: { form: Draft }) {
  return <input name="tartib" type="number" min={1} max={form.last} value={form.place || ""} onChange={(event) => form.setPlace(digits(event.target.value))} className={cn(box, "h-[52px] font-semibold")} />;
}

function Text({ form, className }: { form: Draft; className: string }) {
  const text = form.draft.text ?? "";
  return (
    <span className="relative block">
      <textarea name="tavsif" maxLength={200} placeholder="Kategoriya haqida qisqacha tavsif yozing..." value={text} onChange={(event) => form.patch({ text: event.target.value })} className={cn(box, "block resize-none py-3 pb-8", className)} />
      <span className="absolute bottom-2.5 right-3.5 text-[13px] text-muted">{text.length} / 200</span>
    </span>
  );
}

function Pick({ form, className, children }: { form: Draft; className: string; children: React.ReactNode }) {
  return (
    <label className={cn("cursor-pointer focus-within:ring-2 focus-within:ring-[color:var(--food)]", className)}>
      {children}
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { void form.load(event.target.files); event.target.value = ""; }} className="sr-only" />
    </label>
  );
}

function Badge({ item }: { item: Category }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] font-semibold", item.hidden ? "bg-[#e8e9f1] text-[#555a70]" : "bg-[#dcf6e5] text-[#0b7431]")}><span className={cn("size-2 rounded-full", item.hidden ? "bg-[#8d92a8]" : "bg-[#16a34a]")} />{item.hidden ? "Nofaol" : "Faol"}</span>;
}

export function FoodCategories() {
  const menu = useMenu();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("order");
  const [table, setTable] = useState(false);
  const [pick, setPick] = useState("");
  const [sheet, setSheet] = useState(false);
  const rows = menu.list.map((item, index) => ({ ...item, at: index + 1, count: menu.of(item.title).length })).filter((item) => item.title.toLowerCase().includes(query.trim().toLowerCase()));
  if (sort === "name") rows.sort((a, b) => a.title.localeCompare(b.title, "uz"));
  if (sort === "count") rows.sort((a, b) => b.count - a.count);
  const current = menu.list.find((item) => item.title === pick) ?? menu.list[0];
  const [more, setMore] = useState("");
  /** Moves a category one place or hides it, right from its card. */
  const shift = (title: string, by: number) => { const list = [...menu.list]; const from = list.findIndex((item) => item.title === title); const to = from + by; if (to < 0 || to >= list.length) return; [list[from], list[to]] = [list[to], list[from]]; menu.saveCategories(list); setMore(""); };
  const hide = (title: string) => { menu.saveCategories(menu.list.map((item) => (item.title === title ? { ...item, hidden: !item.hidden } : item))); setMore(""); };
  const hidden = menu.list.filter((item) => item.hidden).length;
  const tiles = [["Jami kategoriyalar", menu.list.length, Layers, "red"], ["Jami taomlar", menu.products.length, Hamburger, "orange"], ["Faol kategoriyalar", menu.list.length - hidden, Eye, "green"], ["Nofaol kategoriyalar", hidden, Ban, "red"]] as const;
  return (
    <Page>
      <FoodHead icon={Layers} title="Kategoriyalar" sub="Menyuni qulay boshqarish uchun taomlarni kategoriyalarga ajrating." brief="Menyudagi taomlarni kategoriyalarga ajrating." />
      <div className="mt-[14px] grid grid-cols-2 items-center gap-[10px] md:grid-cols-4 md:gap-[16px] xl:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
        {tiles.map(([label, value, Icon, tone]) => <Tile key={label} className="min-w-0 [&_.whitespace-nowrap]:truncate" icon={Icon} tone={tone} label={label} value={`${value} ta`} />)}
        <Link href="/kabinet/kategoriyalar/yangi" className={cn(redButton, "h-[54px] whitespace-nowrap px-7 text-[18px] font-medium max-md:hidden md:col-span-4 md:justify-self-end xl:col-span-1")}><Plus className="size-5" /> Yangi kategoriya qo&apos;shish</Link>
      </div>
      <div className="mt-[18px] grid items-start gap-[24px] max-md:mt-[16px] xl:grid-cols-[minmax(0,884fr)_minmax(400px,464fr)]">
        <div className="min-w-0">
          <Card className="flex flex-wrap items-center gap-[16px] p-[10px] pr-[14px] max-md:gap-[10px] max-md:bg-transparent max-md:p-0 max-md:shadow-none">
            <label className={cn(box, "flex h-[46px] min-w-[200px] flex-1 items-center gap-2.5")}><Search className="size-[18px] shrink-0 text-muted" /><input aria-label="Kategoriya qidirish" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Kategoriya nomini qidiring..." className="w-full min-w-0 flex-1 bg-transparent outline-none" /></label>
            <Choice label="Saralash" value={sort} set={setSort} options={[["order", "Saralash: tartib bo'yicha"], ["name", "Nomi bo'yicha"], ["count", "Taomlar soni bo'yicha"]]} className="h-[46px] w-[232px] max-md:hidden" />
            {([[false, LayoutGrid, "Kartalar"], [true, List, "Ro'yxat"]] as const).map(([value, Icon, label]) => <button key={label} type="button" aria-label={label} aria-pressed={table === value} onClick={() => setTable(value)} className={cn("grid size-[46px] place-items-center rounded-[12px]", table === value ? "bg-[linear-gradient(180deg,#e01010,#a80606)] text-white" : "bg-[#f3f1fa] text-ink")}><Icon className="size-5" /></button>)}
          </Card>
          <div className={cn("mt-4 grid", table ? "grid-cols-1 gap-2" : "grid-cols-2 gap-x-[19px] gap-y-[26px] max-md:gap-[13px] md:grid-cols-3 min-[93.75rem]:grid-cols-4")}>
            {rows.map((item) => (
              <div key={item.title} className={cn("relative rounded-[16px] border-2 bg-white shadow-[0_4px_16px_rgba(70,40,90,.08)]", current?.title === item.title ? "border-[#f01c1c]" : "border-transparent")}>
                <button type="button" data-cat={item.title} onClick={() => { setPick(item.title); setSheet(true); }} className={cn("block w-full text-left", table && "flex items-center gap-3 pr-14")}>
                  <span className={cn("relative block shrink-0 overflow-hidden bg-[#f6efe9]", table ? "size-[64px] rounded-l-[14px]" : "h-[178px] rounded-t-[14px] max-md:h-[108px]")}>
                    <img src={item.image} alt="" className={cn("size-full object-cover", item.hidden && "opacity-55")} />
                    {table ? null : <><span className="absolute left-3 top-[10px] grid size-[34px] max-md:left-2 max-md:top-2 max-md:size-[28px] max-md:rounded-full place-items-center rounded-[10px] bg-white text-[16px] font-semibold">{item.at}</span><span className="absolute right-[11px] top-[12px]"><Badge item={item} /></span></>}
                  </span>
                  <span className="flex min-w-0 flex-1 items-start gap-[9px] px-[13px] pb-[18px] pt-[14px] max-md:items-center max-md:gap-[12px] max-md:pb-[11px] max-md:pt-[9px]"><span aria-hidden className="text-[26px] leading-[1.05]">{iconOf(item)}</span><span className="min-w-0"><b className="block truncate text-[17.5px] font-semibold text-ink max-md:text-[17px] max-md:font-bold max-md:tracking-[-0.02em]">{item.title}</b><span className="mt-[5px] block text-[15.5px] text-body max-md:mt-[1px] max-md:text-[14.5px]">{item.count} ta taom{item.sale ? " • Aksiya" : ""}</span></span></span>
                  {table ? <Badge item={item} /> : null}
                </button>
                <span className="absolute bottom-[14px] right-[10px]">
                  <button type="button" aria-label={`${item.title}: amallar`} aria-expanded={more === item.title} onClick={() => setMore(more === item.title ? "" : item.title)} className="grid size-[34px] place-items-center rounded-[9px] text-ink hover:bg-slate-100"><MoreHorizontal className="size-[22px]" strokeWidth={2.6} /></button>
                  {more === item.title ? <span className="absolute bottom-[38px] right-0 z-20 block w-[190px] rounded-[12px] border border-line bg-white py-1 text-[14.5px] font-medium text-ink shadow-xl [&>*]:flex [&>*]:h-[40px] [&>*]:w-full [&>*]:items-center [&>*]:gap-2.5 [&>*]:px-3.5"><button type="button" onClick={() => { setPick(item.title); setSheet(true); setMore(""); }}><Pencil className="size-4" /> Tahrirlash</button><button type="button" onClick={() => shift(item.title, -1)}><ChevronUp className="size-4" /> Oldinga surish</button><button type="button" onClick={() => shift(item.title, 1)}><ChevronDown className="size-4" /> Orqaga surish</button><button type="button" onClick={() => hide(item.title)}>{item.hidden ? <><Eye className="size-4" /> Saytda ko&apos;rsatish</> : <><EyeOff className="size-4" /> Saytdan yashirish</>}</button></span> : null}
                </span>
              </div>
            ))}
          </div>
          <Link href="/kabinet/kategoriyalar/yangi" className={cn(redButton, "sticky bottom-[100px] z-20 mx-auto mt-[18px] h-[52px] w-[88%] !rounded-[16px] text-[19px] font-medium md:hidden")}><Plus className="size-[24px]" /> Yangi kategoriya qo&apos;shish</Link>
          {!rows.length ? <p className="py-14 text-center text-[15.5px] text-muted">{query ? "Bunday kategoriya topilmadi." : "Hali kategoriya yo'q. Birinchisini qo'shing."}</p> : null}
        </div>
        {current ? (
          <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-40 max-xl:overflow-y-auto max-xl:bg-black/45 max-xl:p-3 max-md:z-[60] max-md:bg-[linear-gradient(#2a0b10_0_40px,#f7f6fc_40px)] max-md:!p-0 max-md:!pt-[10px]", !sheet && "max-xl:hidden")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}>
            <Editor key={current.title} item={current} onDone={(title) => { setPick(title); setSheet(false); }} />
          </div>
        ) : null}
      </div>
    </Page>
  );
}

function Editor({ item, onDone }: { item: Category; onDone: (title: string) => void }) {
  const menu = useMenu();
  const { toast } = useApp();
  const form = useCategory(item);
  const [ask, setAsk] = useState(false);
  const { draft, patch } = form;
  const goods = menu.of(item.title);
  const last = item.title === "Boshqa" && goods.length > 0;
  const remove = () => {
    goods.forEach((product) => menu.save({ ...product, category: "Boshqa" }));
    menu.saveCategories(menu.list.filter((one) => one.title !== item.title));
    toast("success", `${item.title} o'chirildi`);
    onDone("");
  };
  return (
    <Card className="mx-auto max-w-[480px] space-y-3 max-md:min-h-[calc(100dvh/var(--base-ui)-10px)] max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-[24px] max-md:bg-[#f7f6fc]">
      <header className="flex items-center gap-2 md:hidden"><button type="button" aria-label="Orqaga" onClick={() => onDone(item.title)} className="-ml-1 grid size-[40px] place-items-center"><ArrowLeft className="size-[26px] text-ink" /></button><h2 className="text-[26px] font-bold tracking-[-0.03em] text-ink">Kategoriya tahriri</h2></header>
      <div className="max-md:hidden"><Title icon={Layers} text="Kategoriya tahriri" right={<Toggle on={!draft.hidden} set={(on) => patch({ hidden: !on })} title="Faol" />} /></div>
      <div className="md:hidden"><Title icon={Layers} text="Asosiy ma'lumotlar" right={<Toggle on={!draft.hidden} set={(on) => patch({ hidden: !on })} title="Faol" />} /></div>
      <Field label="Kategoriya nomi" must><input name="kategoriya" maxLength={60} value={draft.title} onChange={(event) => patch({ title: event.target.value })} className={cn(box, "h-[48px]")} /></Field>
      <Field label="Tavsif" hint="(ixtiyoriy)"><Text form={form} className="h-[84px]" /></Field>
      <div>
        <span className="mb-1.5 block text-[14.5px] font-semibold text-ink">Kategoriya rasmi</span>
        <div className="relative h-[124px] overflow-hidden rounded-[14px] bg-[#f6efe9]">
          <img src={draft.image} alt="" className="size-full object-cover" />
          <Pick form={form} className="absolute right-3 top-3 grid size-[42px] place-items-center rounded-[11px] bg-white"><Pencil className="size-5" /><span className="sr-only">Rasmni almashtirish</span></Pick>
          <button type="button" aria-label="Rasmni o'chirish" onClick={() => patch({ image: BLANK })} className="absolute right-3 top-[64px] grid size-[42px] place-items-center rounded-[11px] bg-white text-[#b4230c]"><Trash2 className="size-5" /></button>
        </div>
      </div>
      <h3 className="!mt-[18px] text-[19px] font-semibold tracking-[-0.02em] text-ink">Ko&apos;rinish va tartib</h3>
      <div className="!mt-[8px] grid grid-cols-2 gap-[22px]">
        <Field label="Tartib raqami"><Place form={form} /></Field>
        <Field label="Ikonka" hint="(panelda)"><span className="relative block"><select name="ikonka" value={iconOf(draft)} onChange={(event) => patch({ icon: event.target.value })} className={cn(box, "h-[52px] appearance-none text-[26px]")}>{ICONS.map((icon) => <option key={icon}>{icon}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3.5 top-[17px] size-[18px]" /></span></Field>
      </div>
      <div className="grid grid-cols-2 gap-3"><Toggle on={Boolean(draft.home)} set={(home) => patch({ home })} title="Bosh sahifada" /><Toggle on={Boolean(draft.sale)} set={(sale) => patch({ sale })} title="Aksiya belgisi" /></div>
      {ask ? (
        <div className="rounded-[13px] bg-[#ffe9e3] p-3.5 text-[14.5px] text-[#7c1a0a]">
          {goods.length ? `${goods.length} ta taom «Boshqa» kategoriyasiga o'tadi. O'chirilsinmi?` : "Kategoriya o'chirilsinmi?"}
          <div className="mt-3 grid grid-cols-2 gap-2"><button type="button" onClick={() => setAsk(false)} className={cn(plainButton, "h-[44px]")}>Yo&apos;q</button><button type="button" data-remove onClick={remove} className={cn(redButton, "h-[44px]")}>Ha, o&apos;chirilsin</button></div>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_1.4fr] gap-2.5 border-t border-line/60 pt-3">
          <button type="button" onClick={() => { if (last) toast("info", "Avval bu kategoriyadagi taomlarni boshqasiga o'tkazing"); else setAsk(true); }} className="flex h-[50px] items-center justify-center gap-2 rounded-[13px] border border-[#d63a1b] text-[15.5px] font-semibold text-[#c42b12]"><Trash2 className="size-5" /> O&apos;chirish</button>
          <button type="button" data-save onClick={() => { if (form.save()) { toast("success", "Kategoriya saqlandi"); onDone(draft.title.trim()); } }} className={cn(redButton, "h-[50px] text-[15.5px]")}><Check className="size-5" /> Saqlash</button>
        </div>
      )}
    </Card>
  );
}

/* ------------------------------------------------------ Yangi kategoriya */

/** One white block on a phone, a plain part of the card on a wide screen. */
const pane = "max-md:rounded-[16px] max-md:bg-white max-md:p-[16px] max-md:shadow-[0_4px_22px_rgba(70,40,90,.07)]";

export function FoodCategoryNew() {
  const form = useCategory();
  const { toast } = useApp();
  const router = useRouter();
  const { draft, patch } = form;
  const own = draft.image.startsWith("data:");
  // Telefonda uch bosqich: ma'lumot, ko'rinish, sayt sozlamalari.
  const [step, setStep] = useState(0);
  const only = (at: number) => step !== at && "max-md:hidden";
  const next = () => {
    if (step === 0 && !draft.title.trim()) { toast("error", "Kategoriya nomini yozing"); return; }
    setStep(step + 1);
    window.scrollTo({ top: 0 });
  };
  const save = (hidden?: boolean) => {
    if (!form.save(hidden)) return;
    toast("success", hidden ? "Qoralama saqlandi: saytda ko'rinmaydi" : "Kategoriya qo'shildi");
    router.push("/kabinet/kategoriyalar");
  };
  return (
    <Page>
      <BackHead href="/kabinet/kategoriyalar" title="Yangi kategoriya qo'shish" sub="Menyuni tartibli va qulay ko'rsatish uchun yangi kategoriya yarating." />
      <Stepper steps={["Asosiy ma'lumotlar", "Ko'rinish sozlamalari", "Sayt sozlamalari"]} at={step} go={setStep} />
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] items-stretch gap-4 max-md:mt-[12px] xl:grid-cols-[minmax(0,1.86fr)_minmax(0,1fr)]">
        <Card className={cn("max-md:space-y-[10px] max-md:bg-transparent max-md:p-0 max-md:shadow-none", step === 1 && "max-md:hidden")}>
          <div className={cn(pane, only(0))}>
          <Title icon={Layers} text="Kategoriya ma'lumotlari" />
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_110px] gap-x-4 gap-y-4 md:grid-cols-[2fr_1fr] md:gap-x-9">
            <Field label="Kategoriya nomi" must><input name="kategoriya" maxLength={60} placeholder="Masalan: Burgerlar" value={draft.title} onChange={(event) => patch({ title: event.target.value })} className={cn(box, "h-[52px]")} /></Field>
            <Field label="Tartib raqami"><Place form={form} /></Field>
            <Field label="Tavsif" hint="(ixtiyoriy)" className="col-span-2"><Text form={form} className="h-[102px]" /></Field>
          </div>
          </div>
          <div className={cn(pane, only(0))}>
          <div className="mt-4 grid gap-5 max-md:mt-0 max-md:grid-cols-[minmax(0,1fr)] max-md:gap-[12px] md:grid-cols-[1fr_1.3fr]">
            <div>
              <span className="mb-2 block text-[14.5px] font-semibold text-ink">Kategoriya rasmi<span className="text-[#e11d2e]"> *</span></span>
              <Pick form={form} className="relative flex h-[194px] max-md:h-[128px] flex-col items-center justify-center overflow-hidden rounded-[14px] border border-dashed border-[color:var(--food)] bg-[#fff0ed] text-center text-[14.5px] text-muted">
                {own ? (
                  <><img src={draft.image} alt="" className="absolute inset-0 size-full object-cover" /><span className="relative mb-3 mt-auto rounded-full bg-white px-4 py-1.5 text-[14px] font-semibold text-ink">Boshqa rasm tanlash</span></>
                ) : (
                  <><span className="mb-2 grid size-[62px] place-items-center rounded-[14px] bg-[#ffdcd6] text-[color:var(--food)]"><ImageIcon className="size-10" /></span><b className="text-[20px] text-[#a81d0b]">Rasm yuklash</b>JPG, PNG, WebP</>
                )}
              </Pick>
            </div>
            
            <div>
              <span className="mb-2 block text-[14.5px] font-semibold text-ink">Yoki namunaviy rasm tanlang</span>
              <div className="grid grid-cols-4 gap-3 max-md:flex max-md:gap-[8px] max-md:overflow-x-auto">
                {SAMPLES.map((item) => {
                  const on = draft.image === item.image;
                  return (
                    <button key={item.image} type="button" aria-label={item.label} aria-pressed={on} onClick={() => patch({ image: item.image })} className={cn("relative h-[90px] max-md:h-[66px] max-md:w-[74px] max-md:shrink-0 overflow-hidden rounded-[13px] bg-[#f6efe9] ring-offset-2", on && "ring-2 ring-[color:var(--food)]")}>
                      <img src={item.image} alt="" className="size-full object-cover" />
                      {on ? <span className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-[color:var(--food)] text-white"><Check className="size-4" strokeWidth={3} /></span> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          </div>
          <div className={cn(pane, only(2))}>
          <div className="mt-6 max-md:mt-0"><Title icon={Settings} text="Saytda ko'rsatish sozlamalari" /></div>
          <div className="mt-4 grid gap-5 max-md:mt-[6px] max-md:gap-0 max-md:divide-y max-md:divide-line/60 max-md:[&>label]:py-[9px] max-md:[&>label_b]:text-[16px] md:grid-cols-3">
            <Toggle on={!draft.hidden} set={(on) => patch({ hidden: !on })} title="Saytda ko'rsatish" text="Kategoriya mijozlar saytida ko'rinadi" />
            <Toggle on={Boolean(draft.home)} set={(home) => patch({ home })} title="Bosh sahifada chiqarish" text="Taomlari alohida blokda ko'rinadi" />
            <Toggle on={Boolean(draft.sale)} set={(sale) => patch({ sale })} title="Aksiya belgisi qo'yish" text="Rasm ustida «Aksiya» belgisi chiqadi" />
          </div>
          </div>
        </Card>
        <Card className={cn(only(1))}>
          <Title icon={Monitor} text="Saytdagi ko'rinishi" />
          <div className="mx-auto mt-12 max-md:mt-5 max-w-[370px] rounded-[24px] border border-line bg-white p-3 shadow-[0_14px_34px_rgba(60,20,10,.12)]">
            <div className="relative h-[224px] overflow-hidden rounded-[17px] bg-[#f6efe9]">
              {draft.image ? <img src={draft.image} alt="" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-[14.5px] text-muted">Rasm tanlang</span>}
              {draft.sale ? <span className="absolute right-3 top-3 rounded-full bg-[#e02b1d] px-3 py-1 text-[13px] font-semibold text-white">Aksiya</span> : null}
            </div>
            <div className="flex items-center gap-4 px-3 py-4">
              <span className="grid size-[50px] shrink-0 place-items-center rounded-[14px] bg-[#fff1ea] text-[color:var(--food)]"><Hamburger className="size-7" /></span>
              <span className="min-w-0 flex-1"><b className="block truncate text-[21px] text-ink">{draft.title || "Kategoriya nomi"}</b><span className="text-[15.5px] text-muted">0 ta taom</span></span><ChevronRight className="size-6" />
            </div>
          </div>
        </Card>
      </div>
      {step < 2 ? <button type="button" onClick={next} className={cn(redButton, "mt-4 h-[54px] w-full text-[18px] md:hidden")}>Keyingi bosqich <ArrowRight className="size-5" /></button> : null}
      <div className={cn("mt-4 grid gap-4 max-md:gap-[12px] max-md:[&>button]:h-[52px] md:grid-cols-[1fr_1.12fr]", step < 2 && "max-md:hidden")}>
        <button type="button" onClick={() => save(true)} className={cn(plainButton, "!bg-[#f5f4fb] h-[62px] text-[18px]")}><Eye className="size-6" /> Qoralama saqlash</button>
        <button type="button" data-save onClick={() => save()} className={cn(redButton, "h-[62px] text-[18px]")}><Plus className="size-6" /> Kategoriyani qo&apos;shish</button>
      </div>
    </Page>
  );
}
