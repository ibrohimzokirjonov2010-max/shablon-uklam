"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Camera, ChevronDown, FolderOpen, GripVertical, Pencil, Plus, Trash2 } from "lucide-react";
import { useMenu } from "./food-kit";
import { Ask, Card, Empty, Field, Find, Head, Photo, Pick, Pill, Sheet, Switch, Title, box, lineBtn, mainBtn, muted, softBtn } from "./shop-kit";
import { cn } from "@/lib/cn";
import type { Category } from "@/lib/goods";
import { shrinkImage } from "@/lib/image";
import { useWords } from "@/lib/own";
import { useShopData } from "@/lib/shop-panel";

const OTHER = "Guruhsiz";

export function ShopCats() {
  const { list, products, saveCategories, of } = useMenu();
  const app = useShopData();
  const words = useWords();
  const router = useRouter();
  const [text, setText] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const [edit, setEdit] = useState<Category | "yangi" | null>(null);
  const [gone, setGone] = useState<Category | null>(null);
  const [held, setHeld] = useState<string | null>(null);
  const groups = [...new Set(list.map((one) => one.parent?.trim()).filter(Boolean) as string[])];
  const name = (one: Category) => one.parent?.trim() || OTHER;
  const shown = list.filter((one) => (group === null || name(one) === group) && one.title.toLowerCase().includes(text.trim().toLowerCase()));
  const sorted = groups.length ? [...groups, OTHER].flatMap((one) => shown.filter((item) => name(item) === one)) : shown;
  const patch = (title: string, change: Partial<Category>) => saveCategories(list.map((one) => (one.title === title ? { ...one, ...change } : one)));
  /** Puts one category before or after its neighbour of the same group. */
  const shift = (title: string, by: number) => {
    const same = list.filter((one) => name(one) === name(list.find((item) => item.title === title)!));
    const other = same[same.findIndex((one) => one.title === title) + by];
    if (!other) return;
    const next = [...list];
    const [a, b] = [next.findIndex((one) => one.title === title), next.findIndex((one) => one.title === other.title)];
    [next[a], next[b]] = [next[b], next[a]];
    saveCategories(next);
  };
  const drop = (target: string) => {
    if (!held || held === target) return;
    const next = list.filter((one) => one.title !== held);
    const moved = { ...list.find((one) => one.title === held)!, parent: list.find((one) => one.title === target)!.parent };
    const down = list.findIndex((one) => one.title === held) < list.findIndex((one) => one.title === target);
    next.splice(next.findIndex((one) => one.title === target) + (down ? 1 : 0), 0, moved);
    saveCategories(next);
  };
  const image = (one: Category) => one.image || of(one.title).find((product) => product.image)?.image;
  const save = (old: Category | undefined, next: Category) => {
    if (list.some((one) => one !== old && one.title.toLowerCase() === next.title.toLowerCase())) return "Bunday bo'lim bor";
    saveCategories(old ? list.map((one) => (one.title === old.title ? { ...one, ...next } : one)) : [...list, next]);
    if (old && old.title !== next.title) {
      of(old.title).forEach((product) => app.upsertProduct({ ...product, category: next.title }));
      if (app.style.deals?.some((deal) => deal.category === old.title)) app.patchStyle({ deals: app.style.deals.map((deal) => (deal.category === old.title ? { ...deal, category: next.title } : deal)) });
    }
    app.toast("success", old ? "Saqlandi" : `${next.title} qo'shildi`);
    setEdit(null);
    return "";
  };
  const treeRow = "flex min-h-11 w-full items-center gap-3 rounded-[11px] px-3 text-left text-[16px]";
  return (
    <>
      <Head title="Kategoriyalar"><button type="button" onClick={() => setEdit("yangi")} className={cn(mainBtn, "h-[48px] px-5 text-[15.5px]")}><Plus className="size-5" /><span><span className="max-md:hidden">Kategoriya qo&apos;shish</span><span className="md:hidden">Yangi</span></span></button></Head>
      {list.length ? (
        <div className={cn("grid grid-cols-[minmax(0,1fr)] items-start gap-4", "lg:grid-cols-[290px_minmax(0,1fr)]")}>
          <Card className="p-3 max-lg:hidden">
            <Title className="px-2 pb-2 pt-1">Bo&apos;limlar</Title>
            <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)} className={cn(treeRow, "font-bold", group === null ? "bg-[#EDE2FF] text-[#4A08A8]" : "hover:bg-[#F6F0FF]")}><FolderOpen className="size-[22px]" /><span className="flex-1">Hammasi</span><Pill>{list.length}</Pill></button>
            {(groups.length ? [...groups, ...(list.some((one) => !one.parent?.trim()) ? [OTHER] : [])] : []).map((one) => <div key={one} className="mt-1"><button type="button" aria-pressed={group === one} onClick={() => setGroup(group === one ? null : one)} className={cn(treeRow, "font-bold", group === one ? "bg-[#EDE2FF] text-[#4A08A8]" : "hover:bg-[#F6F0FF]")}><ChevronDown className="size-5" /><span className="min-w-0 flex-1 truncate">{one}</span><Pill>{list.filter((item) => name(item) === one).length}</Pill></button><ul className="ml-[21px] border-l-2 border-[#E5DFF4] pl-3">{list.filter((item) => name(item) === one).map((item) => <li key={item.title} className={cn("flex min-h-9 items-center gap-2 text-[15.5px]", item.hidden && "opacity-55")}><span className="min-w-0 flex-1 truncate">{item.title}</span><span className={cn("text-[14.5px] tabular-nums", muted)}>{of(item.title).length}</span></li>)}</ul></div>)}
            {groups.length ? null : <p className={cn("px-3 pb-2 pt-3 text-[15px] leading-snug", muted)}>Bo&apos;limlar ko&apos;paysa, ularni guruhlang: masalan, Erkaklar, Ayollar, Bolalar.</p>}
          </Card>
          <Card>
            <div className="flex flex-wrap items-center gap-3 p-3 md:p-4"><h2 className="mr-auto text-[19px] font-extrabold tracking-[-0.03em] max-md:hidden">{group ?? "Barcha kategoriyalar"} <span className={cn("font-semibold", muted)}>({shown.length} ta)</span></h2><Find value={text} set={setText} hint="Kategoriya nomi" className="w-full md:w-[320px]" /></div>
            <ul className="border-t border-[#EDE8F7]">{sorted.map((one, index) => {
              const count = of(one.title).length;
              const start = groups.length > 0 && (index === 0 || name(sorted[index - 1]) !== name(one));
              const same = list.filter((item) => name(item) === name(one));
              const place = same.indexOf(one);
              return (
                <li key={one.title}>
                  {start ? <div className="flex items-center gap-2.5 bg-[#F0E7FF] px-4 py-2.5 text-[16.5px] font-extrabold"><FolderOpen className="size-[22px] text-[#5A0BCB]" /><span className="flex-1">{name(one)}</span><Pill className="!bg-white">{same.length} ta</Pill></div> : null}
                  <div draggable onDragStart={(event) => { setHeld(one.title); event.dataTransfer.effectAllowed = "move"; }} onDragEnd={() => setHeld(null)} onDragOver={(event) => { if (held) event.preventDefault(); }} onDrop={(event) => { event.preventDefault(); drop(one.title); setHeld(null); }} className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#EDE8F7] px-3 py-2.5 md:px-4", held === one.title && "bg-[#F6F0FF] opacity-60")}>
                    <GripVertical className="hidden size-5 shrink-0 cursor-grab text-[#8A83A8] lg:block" aria-hidden />
                    <button type="button" onClick={() => setEdit(one)} className={cn("flex min-w-0 flex-1 basis-[180px] items-center gap-3 text-left", one.hidden && "opacity-55")}><Photo src={image(one)} size={56} /><span className="min-w-0 leading-tight"><b className="block truncate text-[17px]">{one.title}</b><span className={cn("text-[14.5px]", muted)}>{count} ta {words.item.toLowerCase()}{one.hidden ? ", yashirin" : ""}</span></span></button>
                    <span className="flex items-center gap-1.5 max-md:ml-auto"><button type="button" disabled={!place} aria-label={`${one.title}: yuqoriga`} onClick={() => shift(one.title, -1)} className={cn(softBtn, "size-11")}><ArrowUp className="size-5" /></button><button type="button" disabled={place === same.length - 1} aria-label={`${one.title}: pastga`} onClick={() => shift(one.title, 1)} className={cn(softBtn, "size-11")}><ArrowDown className="size-5" /></button><Switch on={!one.hidden} set={(on) => patch(one.title, { hidden: !on })} label={`${one.title} bo'limlar qatorida ko'rinsin`} /><button type="button" aria-label={`${one.title}: tahrirlash`} onClick={() => setEdit(one)} className={cn(softBtn, "size-11 max-md:hidden")}><Pencil className="size-5" /></button><button type="button" aria-label={`${one.title}: o'chirish`} onClick={() => setGone(one)} className="grid size-11 place-items-center rounded-[12px] border border-[#FFC9CD] bg-[#FFF2F3] text-[#C4131F]"><Trash2 className="size-5" /></button></span>
                  </div>
                </li>);
            })}</ul>
            {sorted.length ? null : <Empty icon={FolderOpen} title="Bunday kategoriya yo'q" />}
          </Card>
        </div>
      ) : <Card><Empty icon={FolderOpen} title="Hali kategoriya yo'q" text={words.ask}><button type="button" onClick={() => setEdit("yangi")} className={cn(mainBtn, "h-12 px-6 text-[16px]")}><Plus className="size-5" />Kategoriya qo&apos;shish</button></Empty></Card>}
      {edit ? <Form old={edit === "yangi" ? undefined : edit} groups={groups} hint={words.ask} save={save} photo={edit === "yangi" ? "" : image(edit) ?? ""} close={() => setEdit(null)} open={edit === "yangi" ? undefined : () => router.push("/kabinet/mahsulotlar")} /> : null}
      {gone ? (of(gone.title).length ? <Sheet title="Bu bo'lim bo'sh emas" close={() => setGone(null)}><p className="mb-5 text-[16.5px] leading-snug">&quot;{gone.title}&quot; ichida {of(gone.title).length} ta {words.item.toLowerCase()} bor. Avval ularni boshqa bo&apos;limga o&apos;tkazing yoki bo&apos;limni yashirib qo&apos;ying.</p><div className="grid grid-cols-2 gap-2.5"><button type="button" onClick={() => setGone(null)} className={cn(softBtn, "h-[52px]")}>Yopish</button><button type="button" onClick={() => { patch(gone.title, { hidden: true }); setGone(null); }} className={cn(mainBtn, "h-[52px]")}>Yashirish</button></div></Sheet> : <Ask title={`${gone.title} o'chirilsinmi?`} text="Bo'lim bo'sh, mahsulotlarga ta'sir qilmaydi." yes="O'chirish" act={() => { saveCategories(list.filter((one) => one.title !== gone.title)); app.toast("success", "O'chirildi"); }} close={() => setGone(null)} />) : null}
      <span className="sr-only">{products.length} ta {words.item.toLowerCase()}</span>
    </>
  );
}

function Form({ old, groups, hint, photo, save, close, open }: { old?: Category; groups: string[]; hint: string; photo: string; save: (old: Category | undefined, next: Category) => string; close: () => void; open?: () => void }) {
  const [form, setForm] = useState<Category>(() => old ?? { title: "", image: "" });
  const [fresh, setFresh] = useState(false);
  const [error, setError] = useState("");
  const pick = async (file?: File) => { if (!file) return; try { const image = await shrinkImage(file, 600); setForm((now) => ({ ...now, image })); } catch { setError("Bu rasm ochilmadi. JPG yoki PNG tanlang."); } };
  return (
    <Sheet title={old ? "Kategoriyani tahrirlash" : "Kategoriya qo'shish"} close={close}>
      <form onSubmit={(event) => { event.preventDefault(); const title = form.title.trim(); if (!title) { setError("Nomini yozing"); return; } setError(save(old, { ...form, title, parent: form.parent?.trim() || undefined })); }} className="grid gap-4">
        <label className="flex cursor-pointer items-center gap-4 rounded-[14px] border-2 border-dashed border-[#B78FF0] p-3 focus-within:bg-[#F6F0FF] hover:bg-[#F6F0FF]">{form.image || photo ? <img src={form.image || photo} alt="" className="size-[84px] rounded-[12px] object-cover" /> : <span className="grid size-[84px] place-items-center rounded-[12px] bg-[#EDE2FF] text-[#5A0BCB]"><Camera className="size-8" /></span>}<b className="text-[16.5px] text-[#5A0BCB]">{form.image ? "Rasmni almashtirish" : "Rasm qo'shish"}</b><input type="file" accept="image/*" className="sr-only" onChange={(event) => { void pick(event.target.files?.[0]); event.target.value = ""; }} /></label>
        <Field label="Nomi" must error={error}><input autoFocus={!old} value={form.title} maxLength={40} placeholder={hint} onChange={(event) => { setForm({ ...form, title: event.target.value }); setError(""); }} className={cn(box, "h-12")} /></Field>
        <Field label="Guruhi" note="ixtiyoriy, faqat sizga ko'rinadi">{fresh || (!groups.length && !form.parent) ? <input value={form.parent ?? ""} maxLength={30} placeholder="Masalan: Erkaklar" onChange={(event) => setForm({ ...form, parent: event.target.value })} className={cn(box, "h-12")} /> : <Pick label="Guruhi" value={form.parent ?? ""} set={(value) => { if (value === "+") { setFresh(true); setForm({ ...form, parent: "" }); } else setForm({ ...form, parent: value }); }} options={[["", "Guruhsiz"], ...groups.map((one) => [one, one] as const), ["+", "+ Yangi guruh"]]} />}</Field>
        <button type="submit" className={cn(mainBtn, "h-[52px] text-[17px]")}>Saqlash</button>
        {open ? <button type="button" onClick={open} className={cn(lineBtn, "h-12 text-[15.5px]")}>Mahsulotlarga o&apos;tish</button> : null}
      </form>
    </Sheet>
  );
}
