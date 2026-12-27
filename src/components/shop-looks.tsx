"use client";

import { useState } from "react";
import { Camera, Check, Plus, Shirt, Trash2, X } from "lucide-react";
import { Card, Empty, Field, Find, Head, box, lineBtn, mainBtn, muted } from "./shop-kit";
import { cn } from "@/lib/cn";
import type { SiteLook } from "@/lib/data/types";
import { money } from "@/lib/format";
import { shrinkImage } from "@/lib/image";
import { MEDIUM_LOOKS } from "@/lib/medium";
import { useShopData } from "@/lib/shop-panel";

const LIMIT = 24, THINGS = 6;

/** Looks of a clothes shop: a photo of the dressed person or mannequin and the goods on it. The site sells them together. */
export function ShopLooks() {
  const { style, products, patchStyle, touch, toast, online } = useShopData();
  const goods = products.filter((one) => one.active && !one.draft);
  const have = new Set(goods.map((one) => one.id));
  const [looks, setLooks] = useState<SiteLook[]>(() => style.looks ?? MEDIUM_LOOKS.filter((look) => look.items.filter((one) => have.has(one.id)).length > 1));
  const [open, setOpen] = useState("");
  const [point, setPoint] = useState("");
  const [find, setFind] = useState("");
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const change = (next: SiteLook[]) => { setLooks(next); setDirty(true); setError(""); };
  const patch = (id: string, next: Partial<SiteLook>) => change(looks.map((one) => (one.id === id ? { ...one, ...next } : one)));
  const show = (id: string) => { setOpen(id); setPoint(""); setFind(""); };
  const add = () => { const id = `obraz-${Date.now().toString(36)}`; change([{ id, name: "", photo: "", hero: true, items: [] }, ...looks]); show(id); };
  const photo = async (id: string, file?: File) => {
    if (!file) return;
    // A new photo makes the old places of the dots wrong.
    try { const next = await shrinkImage(file, 900, "image/jpeg"); const look = looks.find((one) => one.id === id); if (look) patch(id, { photo: next, image: undefined, items: look.items.map((one) => ({ id: one.id })) }); } catch { toast("error", "Bu rasm ochilmadi, boshqasini tanlang"); }
  };
  const save = () => {
    const bad = looks.find((one) => !one.name.trim() || !(one.photo || one.image) || one.items.filter((item) => have.has(item.id)).length < 2);
    if (bad) { show(bad.id); setError(!(bad.photo || bad.image) ? "Obraz rasmini yuklang" : !bad.name.trim() ? "Obraz nomini yozing" : "Obrazga kamida 2 ta kiyim tanlang"); return; }
    const next = looks.map((one) => ({ ...one, name: one.name.trim(), items: one.items.filter((item) => have.has(item.id)) }));
    patchStyle({ looks: next });
    touch();
    setLooks(next);
    setDirty(false);
    toast("success", online ? "Saqlandi. Endi \"Saytga chiqarish\"ni bosing" : "Saqlandi");
  };
  const words = find.trim().toLowerCase();
  return (
    <>
      <Head title="Obrazlar" sub="Bir-biriga mos kiyimlar. Mijoz hammasini birdan savatga soladi">
        <button type="button" disabled={looks.length >= LIMIT} onClick={add} className={cn(mainBtn, "h-12 px-5 text-[16px]")}><Plus className="size-5" />Obraz qo&apos;shish</button>
      </Head>
      {looks.length ? (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
          {looks.map((look) => {
            const chosen = look.items.flatMap((one) => goods.filter((item) => item.id === one.id).map((item) => ({ item, at: one })));
            const picture = look.image || look.photo, sum = chosen.reduce((all, { item }) => all + (item.salePrice || item.price), 0);
            if (open !== look.id) return (
              <Card key={look.id} className="flex items-center gap-4 p-3">
                <button type="button" onClick={() => show(look.id)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                  {picture ? <img src={look.photo || picture} alt="" className="h-[88px] w-[66px] shrink-0 rounded-[11px] bg-[#F1EEF8] object-cover" /> : <span className="grid h-[88px] w-[66px] shrink-0 place-items-center rounded-[11px] bg-[#F1EEF8]"><Shirt className="size-7" /></span>}
                  <span className="min-w-0"><b className="block truncate text-[18px] font-extrabold tracking-[-0.02em]">{look.name || "Nomsiz obraz"}</b><span className={cn("block text-[15.5px]", muted)}>{chosen.length} ta kiyim, {money(sum, style.currency)}</span></span>
                </button>
                <button type="button" onClick={() => show(look.id)} className={cn(lineBtn, "h-11 px-4 text-[15px]")}>O&apos;zgartirish</button>
              </Card>
            );
            const list = goods.filter((one) => !look.items.some((item) => item.id === one.id) && (!words || `${one.name} ${one.category}`.toLowerCase().includes(words))).slice(0, 12);
            return (
              <Card key={look.id} className="grid gap-5 p-4 md:grid-cols-[260px_minmax(0,1fr)] md:p-5">
                <div>
                  <div className="relative mx-auto w-full max-w-[260px]">
                    {picture ? (
                      <button type="button" aria-label="Rasmda joyini belgilash" disabled={!point} onClick={(event) => { const area = event.currentTarget.getBoundingClientRect(); const x = Math.round(((event.clientX - area.left) / area.width) * 1000) / 10, y = Math.round(((event.clientY - area.top) / area.height) * 1000) / 10; patch(look.id, { items: look.items.map((one) => (one.id === point ? { ...one, x, y } : one)) }); setPoint(""); }} className={cn("relative block w-full overflow-hidden rounded-[14px] bg-[#F1EEF8]", point && "cursor-crosshair ring-4 ring-[#B78FF0]")}>
                        <img src={picture} alt="" className="block w-full" />
                        {look.items.map((one, index) => (one.x === undefined || one.y === undefined ? null : <i key={one.id} className={cn("absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[14px] font-bold not-italic shadow-[0_2px_8px_rgba(0,0,0,.35)]", one.id === point && "bg-[#6A11E8] text-white")} style={{ left: `${one.x}%`, top: `${one.y}%` }}>{index + 1}</i>))}
                      </button>
                    ) : null}
                    <label className={cn(picture ? cn(lineBtn, "mt-3 h-11 w-full cursor-pointer text-[15px]") : "grid aspect-[3/4] w-full cursor-pointer place-items-center rounded-[14px] border-2 border-dashed border-[#B78FF0] text-center text-[16px] font-bold text-[#5A0BCB]")}>
                      <span className={cn("inline-flex items-center gap-2", !picture && "flex-col")}><Camera className={picture ? "size-5" : "size-9"} />{picture ? "Rasmni almashtirish" : "Rasm yuklash"}</span>
                      <input type="file" accept="image/*" className="sr-only" onChange={(event) => { void photo(look.id, event.target.files?.[0]); event.target.value = ""; }} />
                    </label>
                  </div>
                </div>
                <div className="grid content-start gap-4">
                  <Field label="Obraz nomi" must><input value={look.name} maxLength={40} placeholder="Masalan: Kuzgi klassika" onChange={(event) => patch(look.id, { name: event.target.value })} className={cn(box, "h-12 font-semibold")} /></Field>
                  <div><b className="mb-1.5 block text-[15px]">Obrazdagi kiyimlar <span className={cn("font-medium", muted)}>(2 tadan {THINGS} tagacha)</span></b>
                    {look.items.length ? <ul className="grid gap-2">{look.items.map((one, index) => { const item = goods.find((good) => good.id === one.id); return item ? (
                      <li key={one.id} className="flex items-center gap-3 rounded-[12px] border border-[#EDE8F7] p-2">
                        <span className="w-5 text-center text-[15px] font-bold">{index + 1}</span>{item.image ? <img src={item.image} alt="" className="h-[52px] w-[40px] rounded-[8px] object-cover" /> : null}
                        <span className="min-w-0 flex-1"><b className="block text-[15.5px] leading-tight">{item.name}</b><span className={cn("whitespace-nowrap text-[14.5px]", muted)}>{money(item.salePrice || item.price, style.currency)}</span></span>
                        {picture ? <button type="button" aria-pressed={point === one.id} onClick={() => setPoint(point === one.id ? "" : one.id)} className={cn("h-11 shrink-0 rounded-[10px] px-3 text-[14.5px] font-bold", point === one.id ? "bg-[#6A11E8] text-white" : "bg-[#F3F0FB] text-[#5A0BCB]")}>{one.x === undefined ? "Belgilash" : "Joyi"}</button> : null}
                        <button type="button" aria-label={`${item.name}: olib tashlash`} onClick={() => patch(look.id, { items: look.items.filter((good) => good.id !== one.id) })} className="grid size-11 shrink-0 place-items-center rounded-[10px] hover:bg-[#F3F0FB]"><X className="size-5" /></button>
                      </li>) : null; })}</ul> : null}
                    {point ? <p role="status" className="mt-2 text-[15.5px] font-semibold text-[#5A0BCB]">Endi rasmda shu kiyim turgan joyni bosing.</p> : null}
                  </div>
                  {look.items.length < THINGS ? <div><Find value={find} set={setFind} hint="Kiyim qidirish" /><div className="mt-2 grid max-h-[268px] gap-1 overflow-y-auto">{list.map((one) => <button key={one.id} type="button" onClick={() => patch(look.id, { items: [...look.items, { id: one.id }] })} className="flex min-h-[56px] items-center gap-3 rounded-[12px] px-2 text-left hover:bg-[#F6F0FF]">{one.image ? <img src={one.image} alt="" loading="lazy" className="h-[46px] w-[36px] rounded-[8px] object-cover" /> : <span className="h-[46px] w-[36px] rounded-[8px] bg-[#F1EEF8]" />}<span className="min-w-0 flex-1 text-[15.5px] font-semibold leading-tight">{one.name}</span><Plus className="size-5 shrink-0 text-[#5A0BCB]" /></button>)}{list.length ? null : <p className={cn("px-2 py-3 text-[15.5px]", muted)}>{goods.length ? "Boshqa kiyim topilmadi" : "Avval \"Mahsulotlar\" bo'limida kiyim qo'shing"}</p>}</div></div> : null}
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[16px] font-semibold"><input type="checkbox" checked={Boolean(look.hero)} onChange={(event) => patch(look.id, { hero: event.target.checked })} className="size-6 accent-[#6A11E8]" />Bosh sahifada ko&apos;rsatish</label>
                  <div className="flex flex-wrap gap-2.5"><button type="button" onClick={() => show("")} className={cn(lineBtn, "h-11 px-4 text-[15px]")}><Check className="size-5" />Yopish</button><button type="button" onClick={() => { change(looks.filter((one) => one.id !== look.id)); show(""); }} className="inline-flex h-11 items-center gap-2 rounded-[12px] px-4 text-[15px] font-bold text-[#B5121F] hover:bg-[#FFE1E3]"><Trash2 className="size-5" />Obrazni o&apos;chirish</button></div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : <Card><Empty icon={Shirt} title="Hali obraz yo'q" text="Kiyingan maneken yoki odam rasmini yuklang va undagi kiyimlarni belgilang. Saytning birinchi ekranida shu chiqadi." /></Card>}
      {error ? <p role="alert" className="mt-4 rounded-[14px] bg-[#FFE1E3] px-4 py-3 text-[16px] font-semibold text-[#8F0D18]">{error}</p> : null}
      {dirty ? <div className="sticky bottom-[calc(84px+env(safe-area-inset-bottom))] z-20 mt-4 flex justify-end md:bottom-4"><button type="button" onClick={save} className={cn(mainBtn, "h-[52px] px-8 text-[17px] shadow-[0_10px_30px_rgba(70,20,150,.3)] max-md:w-full")}><Check className="size-5" />Saqlash</button></div> : null}
    </>
  );
}
