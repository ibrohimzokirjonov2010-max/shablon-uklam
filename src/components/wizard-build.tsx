"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check, FileSpreadsheet, Globe, ImageIcon, Images, Layers, LoaderCircle, Monitor, Palette, Plus, Rocket, Settings, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Trash2, Upload, X,
  type LucideIcon,
} from "lucide-react";
import { AsideRow, AsideTitle, BizCard, BrowserBar, ICONS, MiniSite, NavButtons, OptionRow, Split, StepHead, W, WizShell, mainBtn } from "./wizard-ui";
import { ProductTiles } from "./wizard-steps";
import { useApp } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";
import { addressOf } from "@/lib/own";
import { shrinkImage } from "@/lib/image";
import { readMenuFile } from "@/lib/sheet";
import { askStudio } from "@/lib/wizard-ai";
import { cn } from "@/lib/cn";
import {
  buildPack, cap, catalogOf, categoryGuess, conceptsFor, featuresFor, modulesOf, newItemId, nicheOf, patchWizard, qaOf, readPriceText, sameName, slugOf, useWizard, wizardNow,
  type Check as QaCheck, type Item, type Wiz,
} from "@/lib/wizard";

function useGuard(wiz: Wiz, need: "name" | "goals") {
  const router = useRouter();
  useEffect(() => {
    if (!wiz.niche || !wiz.name.trim()) router.replace("/boshlash");
    else if (need === "goals" && !wiz.goals.length) router.replace("/boshlash?savol=tekshirish");
  }, [wiz.niche, wiz.name, wiz.goals.length, need, router]);
}

/* ------------------------------------------------------------ 5. Funksiyalar */

const PANEL_NAME = { restaurant: "Restoran paneli", clinic: "Klinika paneli", salon: "Salon paneli", shop: "Do'kon paneli" };

export function StepFeatures() {
  const wiz = useWizard();
  const router = useRouter();
  useGuard(wiz, "goals");
  const list = featuresFor(wiz);
  const info = nicheOf(wiz.niche);
  const modules = modulesOf(wiz);
  const panel: [string, boolean][] = info.panel === "restaurant"
    ? [["Bosh sahifa", true], ["Buyurtmalar va oshxona", modules.orders], ["Menyu va kategoriyalar", true], ["Mijozlar", true], ["Yetkazib berish", modules.delivery], ["Marketing va aksiyalar", modules.promos], ["Analitika va moliya", true], ["Sozlamalar", true]]
    : info.panel === "clinic" ? [["Bosh sahifa", true], ["Bemorlar", true], ["Uchrashuvlar", true], ["Xizmatlar", true], ["Sozlamalar", true]]
      : info.panel === "salon" ? [["Kalendar", true], ["Mijozlar", true], ["Yozilishlar", true], ["Analitika", true], ["Marketing", modules.promos], ["Sozlamalar", true]]
        : [["Buyurtmalar", modules.orders], ["Mijozlar", true], ["Mahsulotlar", true], ["Marketing", modules.promos], ["Analitika", true], ["Sozlamalar", true]];
  return (
    <WizShell step={5}>
      <Split aside={(
        <>
          <BizCard wiz={wiz} />
          <AsideTitle>Tanlangan funksiyalar</AsideTitle>
          <div className="space-y-2">{list.filter((item) => wiz.features.includes(item.key)).map((item) => <AsideRow key={item.key} icon={ICONS[item.icon]} label={item.title} />)}</div>
          <div className="rounded-[18px] border bg-white p-4" style={{ borderColor: "#EFE7FB" }}>
            <div className="mb-2 flex items-center gap-2 text-[17px] font-extrabold"><Settings className="size-5" style={{ color: W.muted }} />Admin panel: {PANEL_NAME[info.panel]}</div>
            <p className="mb-2 text-[13.5px] font-semibold" style={{ color: W.muted }}>Tayyor panel ishlatiladi: tanlovingizga qarab bo&apos;limlar yoqiladi yoki yashiriladi.</p>
            <div className="space-y-1">{panel.map(([label, on]) => <div key={label} className="flex items-center justify-between text-[15px] font-bold"><span>{label}</span><span className={cn("rounded-full px-2.5 py-0.5 text-[12.5px]", on ? "bg-[#E4F7E9] text-[#15803D]" : "bg-[#F1EEF7] text-[#8A84AD]")}>{on ? "Faol" : "Yashirin"}</span></div>)}</div>
          </div>
          <ProductTiles wiz={wiz} />
        </>
      )}>
        <StepHead icon={Settings} title="Sayt funksiyalarini belgilash" text="Saytingizda qaysi funksiyalar bo'lishini tanlang." />
        <div className="space-y-3">
          {list.map((item) => <OptionRow key={item.key} icon={item.icon} title={item.title} text={item.text} soon={item.soon} on={!item.soon && wiz.features.includes(item.key)} onClick={() => { if (!item.soon) patchWizard((old) => ({ features: old.features.includes(item.key) ? old.features.filter((one) => one !== item.key) : [...old.features, item.key] })); }} />)}
        </div>
        <NavButtons back="/boshlash/maqsad" onNext={() => router.push("/boshlash/kontent")} />
      </Split>
    </WizShell>
  );
}

/* ------------------------------------------------------------ 6. Kontent */

function Card({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[22px] border bg-white p-4 sm:p-5" style={{ borderColor: "#EFE7FB" }}>
      <div className="mb-3.5 flex items-center gap-3.5">
        <span className="grid size-[54px] shrink-0 place-items-center rounded-[15px] bg-[#F3ECFF]" style={{ color: W.primary }}><Icon className="size-7" strokeWidth={1.9} /></span>
        <div><div className="text-[20px] font-extrabold tracking-[-0.035em]">{title}</div><div className="text-[14.5px] font-semibold" style={{ color: W.muted }}>{text}</div></div>
      </div>
      {children}
    </div>
  );
}

function Drop({ label, text, accept, many, onFiles, className }: { label: string; text: string; accept: string; many?: boolean; onFiles: (files: File[]) => void; className?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <button type="button" onClick={() => ref.current?.click()} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); onFiles([...event.dataTransfer.files]); }} className={cn("flex flex-col items-center justify-center rounded-[16px] border-2 border-dashed px-3 py-4 text-center transition hover:bg-[#FBF8FF]", className)} style={{ borderColor: "#D9CCF3" }}>
      <Upload className="mb-1.5 size-6" style={{ color: W.primary }} />
      <span className="text-[15.5px] font-extrabold">{label}</span>
      <span className="text-[13px] font-semibold" style={{ color: W.muted }}>{text}</span>
      <input ref={ref} type="file" accept={accept} multiple={many} hidden onChange={(event) => { onFiles([...(event.target.files ?? [])]); event.target.value = ""; }} />
    </button>
  );
}

const MB5 = 5 * 1024 * 1024;

/** One price box: keeps what the owner is typing ("$1 500", "500 000 dan") and reads it as they go. */
function PriceBox({ item, usd, onType }: { item: Item; usd: boolean; onType: (raw: string) => void }) {
  const shown = item.price ? `${usd ? "$" : ""}${item.price.toLocaleString("ru-RU").replace(/\s/g, " ")}${item.from ? " dan" : ""}` : "";
  const [raw, setRaw] = useState<string | null>(null);
  return (
    <input
      value={raw ?? shown}
      onChange={(event) => { setRaw(event.target.value); onType(event.target.value); }}
      onBlur={() => setRaw(null)}
      placeholder="Narxini so'rang"
      aria-label="Narxi"
      className="h-9 min-w-0 rounded-[9px] bg-transparent px-2 text-[15px] font-bold outline-none placeholder:text-[13px] placeholder:font-semibold placeholder:text-[#B2ABCF] focus:bg-white focus:ring-2 focus:ring-[#D9C2FB]"
    />
  );
}

export function StepContent() {
  const wiz = useWizard();
  const router = useRouter();
  const { toast } = useApp();
  useGuard(wiz, "name");
  const [reading, setReading] = useState("");
  const info = nicheOf(wiz.niche);
  const items = catalogOf(wiz);
  const setItems = (next: Item[]) => patchWizard({ items: next });
  const edit = (id: string, patch: Partial<Item>) => setItems(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  const services = info.panel === "clinic" || info.panel === "salon";
  const words = {
    photos: info.panel === "restaurant" ? "Taom rasmlari" : services ? "Xizmat rasmlari" : "Mahsulot rasmlari",
    list: info.panel === "restaurant" ? "Menyu (narxlar ro'yxati)" : "Narxlar ro'yxati",
    one: info.panel === "restaurant" ? "taom" : services ? "xizmat" : "mahsulot",
  };
  const usd = wiz.currency === "usd";
  /** What the owner typed in one price box: "$" switches the site to dollars, "dan" marks a starting price. */
  const typePrice = (id: string, raw: string) => {
    const read = readPriceText(raw, usd);
    if (read.usd && !usd) { patchWizard({ currency: "usd" }); toast("info", "Narxlar dollarda ko'rsatiladi. Kerak bo'lsa, so'mga qaytaring."); }
    edit(id, { price: read.price, from: read.from || undefined, confidence: undefined });
  };

  async function takeLogo(file?: File) {
    if (!file) return;
    if (file.size > MB5) { toast("error", "Fayl 5 MB dan katta"); return; }
    try { patchWizard({ logo: await shrinkImage(file, 400, "image/png") }); } catch { toast("error", "Bu rasm ochilmadi, boshqasini tanlang"); }
  }

  async function takePhotos(files: File[]) {
    let next = [...items];
    for (const file of files.slice(0, 20)) {
      if (file.size > MB5) { toast("error", `${file.name}: 5 MB dan katta`); continue; }
      try {
        const image = await shrinkImage(file, 900, "image/jpeg");
        const guess = cap(file.name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim());
        const match = next.find((item) => sameName(item.name, guess)) ?? next.find((item) => item.imageFrom !== "client" && guess.toLowerCase().includes(item.name.toLowerCase()));
        if (match) next = next.map((item) => (item.id === match.id ? { ...item, image, imageFrom: "client" } : item));
        else next = [...next, { id: newItemId(), name: guess || `Yangi ${words.one}`, category: categoryGuess(guess, wiz.niche), price: null, image, imageFrom: "client" }];
      } catch {
        toast("error", `${file.name} ochilmadi`);
      }
    }
    setItems(next);
  }

  async function takeMenu(file?: File) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { toast("error", "Fayl 10 MB dan katta"); return; }
    setReading(file.name);
    try {
      let found: Item[] = [];
      if (/\.(xlsx|csv)$/i.test(file.name)) {
        const rows = await readMenuFile(file);
        const read = rows.map((row) => readPriceText(row.price, usd));
        if (read.some((one) => one.usd) && !usd) patchWizard({ currency: "usd" });
        found = rows.map((row, index) => ({ id: newItemId(), name: cap(row.name), category: row.category || categoryGuess(row.name, wiz.niche), price: read[index].price, ...(read[index].from ? { from: true } : {}) }));
      } else if (/^image\//.test(file.type)) {
        const image = await shrinkImage(file, 1600, "image/jpeg");
        const answer = await askStudio<{ items: { category: string; name: string; price: number | null; confidence: "high" | "medium" | "low" }[]; note_uz: string }>("menyu", { image, niche: wiz.niche }, 90_000);
        if (!answer) { toast("error", "Menyu rasmini o'qish uchun AI hozir ulanmagan. Excel yuklang yoki narxlarni qo'lda yozing."); return; }
        found = answer.items.map((row) => ({ id: newItemId(), name: cap(row.name), category: row.category || categoryGuess(row.name, wiz.niche), price: row.price && row.price > 0 ? row.price : null, confidence: row.confidence }));
        if (!found.length) toast("info", answer.note_uz || "Rasmdan menyu topilmadi");
      } else {
        toast("error", "Excel (.xlsx), CSV yoki rasm yuklang");
        return;
      }
      if (!found.length) { toast("info", `Fayldan ${words.one} topilmadi`); return; }
      // Bir xil nomli mahsulotning narxi yangilanadi, rasmi saqlanadi.
      const merged = [...items];
      for (const row of found) {
        const twin = merged.find((item) => sameName(item.name, row.name));
        if (twin) Object.assign(twin, { price: row.price ?? twin.price, category: row.category || twin.category, confidence: row.confidence });
        else merged.push({ ...row, image: undefined });
      }
      patchWizard({ items: merged.slice(0, 200), menuFile: { name: file.name, size: file.size } });
      toast("success", `${found.length} ta ${words.one} o'qildi`);
    } catch {
      toast("error", "Fayl o'qilmadi. Boshqa faylni sinang yoki qo'lda yozing.");
    } finally {
      setReading("");
    }
  }

  const photos = items.filter((item) => item.imageFrom === "client").length;
  const priced = items.filter((item) => item.price).length;
  return (
    <WizShell step={5}>
      <Split aside={(
        <>
          <BizCard wiz={wiz} />
          <AsideTitle>Yuklangan kontent</AsideTitle>
          <div className="space-y-2">
            <AsideRow icon={ImageIcon} label="Logo" right={wiz.logo ? undefined : <span className="text-[13px] font-semibold" style={{ color: W.muted }}>Yo&apos;q: nom yoziladi</span>} />
            <AsideRow icon={Images} label={`${words.photos} (${photos} ta)`} right={photos ? undefined : <span className="text-[13px] font-semibold" style={{ color: W.muted }}>Yo&apos;q</span>} />
            <AsideRow icon={FileSpreadsheet} label={`Narxlar (${priced}/${items.length})`} right={priced ? undefined : <span className="text-[13px] font-semibold" style={{ color: W.muted }}>&quot;Narxini so&apos;rang&quot;</span>} />
          </div>
          <ProductTiles wiz={wiz} title={cap(info.word)} />
        </>
      )}>
        <StepHead icon={ImageIcon} title="Kontent yuklash" text="Saytingiz uchun kerakli fayllarni yuklang." />
        <div className="space-y-4">
          <Card icon={ImageIcon} title="Logo (brend belgisi)" text="PNG, JPG (maks. 5 MB)">
            <div className="grid grid-cols-2 gap-3">
              {wiz.logo ? (
                <div className="relative grid h-[130px] place-items-center rounded-[16px] border bg-white" style={{ borderColor: W.line }}>
                  <img src={wiz.logo} alt="Logo" className="max-h-[110px] max-w-[90%] object-contain" />
                  <button type="button" aria-label="Logoni olib tashlash" onClick={() => patchWizard({ logo: undefined })} className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-[#9B94C2] text-white"><X className="size-4" /></button>
                </div>
              ) : <div className="grid h-[130px] place-items-center rounded-[16px] bg-[#F6F2FD] px-3 text-center text-[14px] font-semibold" style={{ color: W.muted }}>Logo yo&apos;q bo&apos;lsa, saytda nomingiz yoziladi</div>}
              <Drop label={wiz.logo ? "Boshqa logo yuklash" : "Logo yuklash"} text="PNG, JPG (maks. 5 MB)" accept="image/png,image/jpeg,image/svg+xml,image/webp" onFiles={(files) => takeLogo(files[0])} className="h-[130px]" />
            </div>
          </Card>
          <Card icon={Images} title={words.photos} text={`Fayl nomi ${words.one} nomi bo'lsa, rasm o'zi joyiga tushadi.`}>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {items.filter((item) => item.imageFrom === "client").map((item) => (
                <div key={item.id} className="relative">
                  <img src={item.image} alt={item.name} className="aspect-square w-full rounded-[14px] object-cover" />
                  <button type="button" aria-label="Rasmni olib tashlash" onClick={() => edit(item.id, { image: undefined, imageFrom: undefined })} className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-full bg-[#9B94C2]/90 text-white"><X className="size-4" /></button>
                  <div className="mt-1.5 truncate rounded-full bg-[#F6F2FD] px-2 py-0.5 text-center text-[13.5px] font-bold">{item.name}</div>
                </div>
              ))}
              <Drop label="Rasm qo'shish" text="PNG, JPG" accept="image/png,image/jpeg,image/webp" many onFiles={takePhotos} className="aspect-square" />
            </div>
          </Card>
          <Card icon={FileSpreadsheet} title={words.list} text={`Excel (.xlsx), CSV yoki ${info.panel === "restaurant" ? "menyu" : "narxlar ro'yxati"} rasmini yuklang.`}>
            <div className="grid gap-3 sm:grid-cols-2">
              {wiz.menuFile ? (
                <div className="flex items-center gap-3 rounded-[16px] border bg-white p-3" style={{ borderColor: W.line }}>
                  <span className="grid size-11 place-items-center rounded-[10px] bg-[#1D9B54] text-white"><FileSpreadsheet className="size-6" /></span>
                  <div className="min-w-0 flex-1"><div className="truncate text-[15.5px] font-extrabold">{wiz.menuFile.name}</div><div className="text-[13px] font-semibold" style={{ color: W.muted }}>{Math.max(1, Math.round(wiz.menuFile.size / 1024))} KB</div></div>
                  <button type="button" aria-label="Faylni olib tashlash" onClick={() => patchWizard({ menuFile: undefined })} className="grid size-7 place-items-center rounded-full bg-[#9B94C2] text-white"><X className="size-4" /></button>
                </div>
              ) : null}
              {reading ? <div className="flex items-center gap-3 rounded-[16px] bg-[#F6F1FF] p-4 text-[15px] font-bold" style={{ color: W.primary }}><LoaderCircle className="size-5 ss-spin" />{reading} o&apos;qilmoqda...</div> : <Drop label={wiz.menuFile ? "Boshqa fayl yuklash" : info.panel === "restaurant" ? "Menyu faylini yuklash" : "Narxlar faylini yuklash"} text="Excel, CSV, JPG, PNG (maks. 10 MB)" accept=".xlsx,.csv,image/png,image/jpeg,image/webp" onFiles={(files) => takeMenu(files[0])} className="min-h-[96px]" />}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-[14.5px] font-extrabold">Narxlar qaysi pulda?</span>
              <span role="radiogroup" aria-label="Valyuta" className="inline-flex rounded-[11px] bg-[#F3EEFB] p-1">
                {([["uzs", "So'm"], ["usd", "Dollar ($)"]] as const).map(([key, label]) => <button key={key} type="button" role="radio" aria-checked={(key === "usd") === usd} onClick={() => patchWizard({ currency: key === "usd" ? "usd" : undefined })} className={cn("h-8 rounded-[8px] px-3.5 text-[14px] font-extrabold", (key === "usd") === usd ? "bg-white shadow-sm" : "")} style={{ color: (key === "usd") === usd ? W.primary : W.muted }}>{label}</button>)}
              </span>
              <span className="text-[13px] font-semibold" style={{ color: W.muted }}>Boshlang&apos;ich narx bo&apos;lsa, oxiriga &quot;dan&quot; yozing: 500 000 dan</span>
            </div>
            <div className="mt-3 overflow-hidden rounded-[16px] border" style={{ borderColor: "#EFE7FB" }}>
              <div className="grid grid-cols-[1fr_120px_36px] gap-2 bg-[#F8F5FE] px-3 py-2 text-[13px] font-extrabold sm:grid-cols-[1fr_160px_140px_36px]" style={{ color: W.muted }}><span>Nomi</span><span className="max-sm:hidden">Kategoriya</span><span>Narxi ({usd ? "$" : "so'm"})</span><span /></div>
              {items.map((item) => (
                <div key={item.id} className={cn("grid grid-cols-[1fr_120px_36px] items-center gap-2 border-t px-3 py-1.5 sm:grid-cols-[1fr_160px_140px_36px]", item.confidence && item.confidence !== "high" && "bg-[#FFF8E6]")} style={{ borderColor: "#F2ECFB" }}>
                  <input value={item.name} onChange={(event) => edit(item.id, { name: event.target.value })} aria-label="Nomi" className="h-9 min-w-0 rounded-[9px] bg-transparent px-2 text-[15px] font-bold outline-none focus:bg-white focus:ring-2 focus:ring-[#D9C2FB]" />
                  <input value={item.category} onChange={(event) => edit(item.id, { category: event.target.value })} aria-label="Kategoriya" className="h-9 min-w-0 rounded-[9px] bg-transparent px-2 text-[14.5px] font-semibold outline-none focus:bg-white focus:ring-2 focus:ring-[#D9C2FB] max-sm:hidden" />
                  <PriceBox item={item} usd={usd} onType={(raw) => typePrice(item.id, raw)} />
                  <button type="button" aria-label={`${item.name}ni o'chirish`} onClick={() => setItems(items.filter((one) => one.id !== item.id))} className="grid size-8 place-items-center rounded-[9px] text-[#A39CC6] hover:bg-[#FFF0F0] hover:text-[#D93036]"><Trash2 className="size-4" /></button>
                </div>
              ))}
              <button type="button" onClick={() => setItems([...items, { id: newItemId(), name: "", category: categoryGuess("", wiz.niche), price: null }])} className="flex w-full items-center gap-2 border-t px-4 py-3 text-[15px] font-extrabold hover:bg-[#FBF8FF]" style={{ borderColor: "#F2ECFB", color: W.primary }}><Plus className="size-4" /> Qator qo&apos;shish</button>
            </div>
            {items.some((item) => item.confidence && item.confidence !== "high") ? <p className="mt-2 text-[13.5px] font-semibold text-[#A86400]">Sariq qatorlarni AI aniq o&apos;qiy olmadi: nom va narxni tekshiring.</p> : null}
            {items.some((item) => item.imageFrom !== "client") ? <p className="mt-2 text-[13.5px] font-semibold" style={{ color: W.muted }}>Rasmi yuklanmagan {info.word}ga namuna rasm qo&apos;yildi. O&apos;z rasmingizni yuklasangiz, almashtiriladi.</p> : null}
          </Card>
        </div>
        <NavButtons back="/boshlash?savol=mahsulot" disabled={items.some((item) => !item.name.trim())} note={items.some((item) => !item.name.trim()) ? "Bo'sh qatorga nom yozing yoki o'chiring" : undefined} onNext={() => { patchWizard({ items: items.filter((item) => item.name.trim()) }); router.push("/boshlash?savol=mahsulot"); }} />
      </Split>
    </WizShell>
  );
}

/* ------------------------------------------------------------ 7. Dizayn */

export function StepDesign() {
  const wiz = useWizard();
  const router = useRouter();
  useGuard(wiz, "goals");
  const [phone, setPhone] = useState(false);
  const info = nicheOf(wiz.niche);
  const concepts = useMemo(() => conceptsFor(wiz.niche), [wiz.niche]);
  const packs = useMemo(() => Object.fromEntries(concepts.map((concept) => [concept.id, buildPack({ ...wiz, concept: concept.id })])), [concepts, wiz]);
  const chosen = concepts.find((concept) => concept.id === wiz.concept) ?? concepts[0];
  return (
    <WizShell step={4}>
      <Split wide aside={(
        <>
          <BizCard wiz={wiz} />
          <AsideTitle>Tanlangan dizayn</AsideTitle>
          <div className="flex gap-2">
            {([[false, Monitor, "Kompyuter"], [true, Smartphone, "Telefon"]] as const).map(([value, Icon, label]) => <button key={label} type="button" onClick={() => setPhone(value)} className={cn("inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[14px] font-bold", phone === value ? "text-white" : "bg-white")} style={phone === value ? { background: W.primary } : { color: W.ink }}><Icon className="size-4" />{label}</button>)}
          </div>
          <div className={cn("overflow-hidden rounded-[18px] border bg-white", phone && "mx-auto w-[240px] rounded-[28px] border-[6px] border-[#1E1B2E]")} style={{ borderColor: phone ? undefined : W.line }}>
            <MiniSite site={packs[chosen.id]} width={phone ? 390 : 1280} height={phone ? 430 : 260} />
          </div>
          <div className="flex items-center justify-center gap-2 text-[18px] font-extrabold"><span className="grid size-6 place-items-center rounded-full text-white" style={{ background: W.primary }}><Check className="size-4" strokeWidth={3} /></span>Dizayn {chosen.id.slice(1)} – {chosen.name}</div>
          <div className="rounded-[18px] bg-[#F7F2FF] p-4">
            <div className="mb-2 text-[17px] font-extrabold">Dizayn haqida</div>
            {chosen.points.map((point) => <div key={point} className="flex items-center gap-2.5 py-1 text-[15.5px] font-bold" style={{ color: "#4E4682" }}><Check className="size-5" style={{ color: W.primary }} strokeWidth={3} />{point}</div>)}
          </div>
        </>
      )}>
        <StepHead icon={Monitor} title="AI taklif qilgan dizaynlar" text={`${wiz.name} uchun ${concepts.length} ta tayyor dizayn, sizning ma'lumotlaringiz bilan. O'zingizga yoqqanini tanlang.`} />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {concepts.map((concept) => {
            const on = concept.id === chosen.id;
            return (
              <button key={concept.id} type="button" onClick={() => patchWizard({ concept: concept.id })} aria-pressed={on} className="group relative rounded-[20px] border-2 bg-white p-2.5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[#D7C4F7] hover:shadow-[0_12px_28px_rgba(110,40,230,.12)]" style={{ borderColor: on ? "#A66BF7" : "#EEE6FA", background: on ? "#FBF7FF" : undefined }}>
                <div className="overflow-hidden rounded-[13px] border" style={{ borderColor: "#F0EAFA" }}><MiniSite site={packs[concept.id]} height={170} /></div>
                <div className="mt-2.5 flex items-center gap-2.5 px-1 pb-1">
                  <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border-2", on && "border-transparent")} style={on ? { background: W.primary } : { borderColor: "#CFC4EA" }}>{on ? <span className="size-2.5 rounded-full bg-white" /> : null}</span>
                  <span className="text-[17px] font-extrabold tracking-[-0.03em]">Dizayn {concept.id.slice(1)} – {concept.name}{on ? <span className="font-bold" style={{ color: W.primary }}> (tanlangan)</span> : null}</span>
                </div>
                <p className="px-1 pb-1 text-[13.5px] font-semibold" style={{ color: W.muted }}>{concept.text}</p>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-[13.5px] font-semibold" style={{ color: W.muted }}>Har bir dizayn {info.short.toLowerCase()} uchun oldindan tayyorlangan shablon: unga nomingiz, {info.word}ingiz, narxlar va rasmlaringiz qo&apos;yildi. Katta fon rasmi namuna, o&apos;zingiznikini keyin almashtirasiz. Ranglar va matnlarni AI Editor orqali o&apos;zgartirasiz.</p>
        <NavButtons back="/boshlash/kontent" label="Shu dizaynda sayt yaratish" onNext={() => router.push("/boshlash/yaratish")} />
      </Split>
    </WizShell>
  );
}

/* ------------------------------------------------------------ 8. Yaratish */

type Task = { title: string; text: string; icon: LucideIcon };
const pause = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

export function StepBuild() {
  const wiz = useWizard();
  const router = useRouter();
  const { createSite, newId, account, sites } = useApp();
  useGuard(wiz, "goals");
  const info = nicheOf(wiz.niche);
  const slug = slugOf(wiz.name) || "mening-saytim";
  const tasks: Task[] = [
    { title: "Asosiy tuzilmani yaratish", text: "Sahifalar va navigatsiyani sozlash", icon: Settings },
    { title: "Dizaynni tatbiq etish", text: "Tanlangan dizaynni o'rnatish", icon: Palette },
    { title: "Kontentni joylashtirish", text: "Logo, mahsulot rasmlari va menyu", icon: Layers },
    { title: "Funksiyalarni sozlash", text: [wiz.features.includes("cart") && "Savatcha", wiz.features.includes("delivery") && "yetkazib berish", wiz.features.includes("booking") && "onlayn yozilish", "admin panel bo'limlari"].filter(Boolean).join(", "), icon: ShoppingCart },
    { title: "Manzilni bog'lash", text: `${addressOf(slug)} manzilini tekshirish`, icon: Globe },
    { title: "Yakuniy tekshirish", text: "Saytni tekshirib, tayyor holatga o'tkazish", icon: ShieldCheck },
  ];
  const [done, setDone] = useState(0);
  const [checks, setChecks] = useState<QaCheck[]>([]);
  const [copyNote, setCopyNote] = useState("");
  const pack = useMemo(() => buildPack(wiz), [wiz]);
  const ran = useRef(false);
  const live = useRef({ createSite, newId, account, sites });
  useEffect(() => { live.current = { createSite, newId, account, sites }; });

  useEffect(() => {
    if (ran.current || !wiz.niche || !wiz.name.trim() || !wiz.goals.length) return;
    ran.current = true;
    void (async () => {
      await pause(700);
      setDone(1);
      await pause(700);
      setDone(2);
      // Website Builder: AI faqat sarlavha va matn yozadi, narx va telefonni yozmaydi.
      if (!wiz.copy) {
        const goods = catalogOf(wiz).map((item) => item.name).slice(0, 12);
        const copy = await askStudio<{ title_uz: string; subtitle_uz: string; about_uz: string }>("matn", { input: { niche: info.id, name: wiz.name, description: wiz.about, products: goods, goals: wiz.goals, features: wiz.features, delivery: wiz.answers.delivery ?? null, city_or_address: wiz.address || null } });
        if (copy?.title_uz.trim()) {
          patchWizard({ copy: { title: copy.title_uz.trim().slice(0, 60), text: copy.subtitle_uz.trim().slice(0, 140), about: copy.about_uz.trim().slice(0, 320), ai: true } });
          setCopyNote("Sarlavha va matnlarni AI yozdi: AI Editor yoki muharrirda o'zgartirasiz.");
        } else setCopyNote(wiz.about.trim() ? "Sarlavha va matnlar sizning tavsifingizdan olindi." : "Tavsif yozilmagan: sarlavhada nomingiz turadi.");
      }
      setDone(3);
      await pause(600);
      setDone(4);
      const taken = await fetch(`/api/sayt?slug=${encodeURIComponent(slug)}`).then((response) => response.status === 200).catch(() => false);
      if (taken) setCopyNote((note) => `${note} ${slug} manzili band: nashr paytida boshqa nom tanlaysiz.`.trim());
      await pause(500);
      setDone(5);
      // Sayt AI matni tayyor bo'lgandan keyin quriladi, tekshiriladi va saqlanadi.
      const now = wizardNow();
      const final = buildPack(now);
      const app = live.current;
      const old = now.created?.siteId && app.sites.some((site) => site.id === now.created?.siteId && site.status === "draft") ? now.created.siteId : app.newId("site");
      app.createSite({ id: old, name: final.name, slug: final.slug, niche: final.niche, template: final.template, sections: final.sections, style: final.style, products: final.products, owner: app.account.name === SAMPLE_OWNER ? "" : app.account.name || "", phone: final.phone });
      patchWizard({ created: { siteId: old, slug: final.slug, at: new Date().toISOString() }, testOrder: null });
      await pause(600);
      setChecks(qaOf(final, now));
      setDone(6);
    })();
  }, [wiz, info.id, slug]);

  const percent = Math.round((Math.min(done, tasks.length) / tasks.length) * 100);
  const ready = done >= tasks.length && checks.length > 0;
  return (
    <WizShell step={6}>
      <Split wide aside={(
        <>
          <BizCard wiz={wiz} />
          <div className="overflow-hidden rounded-[18px] border shadow-sm" style={{ borderColor: W.line }}>
            <BrowserBar address={addressOf(slug)} />
            <MiniSite site={pack} height={250} />
          </div>
          <div className="rounded-[18px] bg-[#F7F2FF] p-4">
            <div className="mb-2 flex items-center gap-2 text-[18px] font-extrabold"><Sparkles className="size-5" style={{ color: W.primary }} />Yaratilayotgan sayt haqida</div>
            {[["Sahifalar", ["Bosh sahifa", info.panel === "restaurant" ? "Menyu" : info.panel === "clinic" || info.panel === "salon" ? "Xizmatlar" : "Katalog", "Aloqa"].join(", ")], [`${cap(info.word)} (${catalogOf(wiz).length} ta)`, catalogOf(wiz).slice(0, 4).map((item) => item.name).join(", ") + (catalogOf(wiz).length > 4 ? " va boshqalar" : "") || "—"], ["Funksiyalar", featuresFor(wiz).filter((item) => wiz.features.includes(item.key)).map((item) => item.title).join(", ") || "—"], ["Dizayn", `${conceptsFor(wiz.niche).find((one) => one.id === wiz.concept)?.name ?? "Klassik"} (tanlangan)`]].map(([label, value]) => <div key={label} className="py-1 text-[15.5px] font-bold"><span>{label}:</span> <span style={{ color: W.primary }}>{value}</span></div>)}
          </div>
        </>
      )}>
        <StepHead icon={Rocket} title={ready ? "Saytingiz tayyor!" : "Saytingiz yaratilmoqda"} text={ready ? `${wiz.name} uchun sayt va admin panel tayyorlandi.` : `${wiz.name} uchun zamonaviy sayt tayyorlanmoqda. Iltimos, biroz kuting...`} />
        <div className="mb-5 flex items-center gap-5">
          <span className="min-w-[132px] shrink-0 text-[54px] font-black tracking-[-0.05em] sm:min-w-[164px] sm:text-[64px]" style={{ color: W.primary }}>{percent}%</span>
          <div className="flex-1"><div className="h-[18px] overflow-hidden rounded-full bg-[#ECE3FB]"><div className="h-full rounded-full bg-[linear-gradient(90deg,#8A33F6,#6519E4)] transition-[width] duration-700" style={{ width: `${percent}%` }} /></div></div>
        </div>
        <div className="overflow-hidden rounded-[20px] border" style={{ borderColor: "#EFE7FB" }}>
          {tasks.map((task, index) => {
            const state = index < done ? "done" : index === done ? "now" : "wait";
            return (
              <div key={task.title} className={cn("flex items-center gap-3.5 border-b px-3.5 py-3.5 last:border-0 sm:px-5", state === "now" && "bg-[#F6F0FF]")} style={{ borderColor: "#F2ECFB" }}>
                {state === "done" ? <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#16A34A] text-white"><Check className="size-5" strokeWidth={3} /></span> : state === "now" ? <LoaderCircle className="size-9 shrink-0 ss-spin" style={{ color: W.primary }} /> : <span className="size-9 shrink-0 rounded-full border-2" style={{ borderColor: "#D9CCF3" }} />}
                <task.icon className="size-8 shrink-0 max-sm:hidden" style={{ color: W.muted }} strokeWidth={1.6} />
                <div className="min-w-0 flex-1"><div className="text-[18px] font-extrabold tracking-[-0.03em]">{task.title}</div><div className="truncate text-[14.5px] font-semibold" style={{ color: W.muted }}>{task.text}</div></div>
                <span className={cn("shrink-0 rounded-full px-3 py-1.5 text-[14px] font-bold max-sm:text-[12.5px]", state === "done" ? "bg-[#E6F7EC] text-[#15803D]" : state === "now" ? "bg-[#EDE1FF] text-[#6A22E0]" : "bg-[#F1EEF7] text-[#8A84AD]")}>{state === "done" ? "Bajarildi" : state === "now" ? "Bajarilmoqda..." : "Kutilmoqda"}</span>
              </div>
            );
          })}
        </div>
        {copyNote ? <p className="mt-3 text-[14px] font-semibold" style={{ color: W.muted }}>{copyNote}</p> : null}
        {ready ? (
          <div className="mt-5 rounded-[20px] border bg-white p-4" style={{ borderColor: "#EFE7FB" }}>
            <div className="mb-2 text-[17px] font-extrabold">Avtomatik tekshiruv</div>
            <div className="grid gap-1.5 sm:grid-cols-2">{checks.map((check) => <div key={check.label} className="flex items-start gap-2 text-[14.5px] font-bold"><span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white", check.ok ? "bg-[#16A34A]" : "bg-[#E8A317]")}>{check.ok ? <Check className="size-3.5" strokeWidth={3} /> : "!"}</span><span>{check.label}{check.note ? <span className="block text-[12.5px] font-semibold" style={{ color: W.muted }}>{check.note}</span> : null}</span></div>)}</div>
          </div>
        ) : null}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-4 py-3 backdrop-blur lg:static lg:mt-6 lg:flex lg:justify-end lg:border-0 lg:bg-transparent lg:p-0" style={{ borderColor: W.line }}>
          <button type="button" disabled={!ready} onClick={() => router.push("/boshlash/sayt-tayyor")} className={cn(mainBtn, "h-[58px] w-full text-[19px] lg:w-[320px]")}>{ready ? "Saytni ko'rish" : "Yaratilmoqda..."}</button>
        </div>
      </Split>
    </WizShell>
  );
}

