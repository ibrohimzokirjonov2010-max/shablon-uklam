"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, Check, Globe, MessageSquareText, Plus, Sparkles, Trash2, UserRound } from "lucide-react";
import { Card, Field, PageHead, input, mainBtn, softBtn } from "./clinic-kit";
import { useTouch } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { shrinkImage } from "@/lib/image";
import { cn } from "@/lib/cn";
import type { SitePeople } from "@/lib/data/types";

const EMPTY: SitePeople = { doctors: [], cases: [], reviews: [] };
const id = () => Math.random().toString(36).slice(2, 9);

/** A photo box: shows the picture or a button to add one. */
function Photo({ value, set, label, wide }: { value: string; set: (image: string) => void; label: string; wide?: boolean }) {
  const { toast } = useApp();
  const take = async (file?: File) => {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { toast("error", "Rasm 8 MB dan katta"); return; }
    try { set(await shrinkImage(file, wide ? 640 : 360)); } catch { toast("error", "Bu rasm ochilmadi. PNG yoki JPG tanlang"); }
  };
  return (
    <label className={cn("relative grid shrink-0 cursor-pointer place-items-center overflow-hidden rounded-[14px] border border-dashed border-[#c9d3e6] bg-[#f6f8fc] text-center text-[13px] font-medium text-[#4a5272]", wide ? "aspect-[4/3] w-full" : "size-[96px]")}>
      {value ? <img src={value} alt={label} className="absolute inset-0 size-full object-cover" /> : <span className="flex flex-col items-center gap-1 px-2"><Camera className="size-[22px] text-[#0060FF]" strokeWidth={1.8} />{label}</span>}
      <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" aria-label={label} onChange={(event) => { void take(event.target.files?.[0]); event.target.value = ""; }} />
    </label>
  );
}

function Remove({ label, run }: { label: string; run: () => void }) {
  return <button type="button" aria-label={label} onClick={run} className="grid size-[40px] shrink-0 place-items-center rounded-[10px] text-[#8a93ab] hover:bg-[#fff3f5] hover:text-[#d61f3a]"><Trash2 className="size-[19px]" /></button>;
}

function Block({ icon: Icon, title, text, count, children, add, addText }: { icon: typeof Globe; title: string; text: string; count: number; children: React.ReactNode; add: () => void; addText: string }) {
  return (
    <Card className="p-[20px] max-md:p-[14px]">
      <div className="flex items-start gap-[12px]">
        <span className="grid size-[44px] shrink-0 place-items-center rounded-[12px] bg-[#e8f1ff] text-[#0060FF]"><Icon className="size-[23px]" strokeWidth={1.8} /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[19px] font-bold tracking-[-0.02em]">{title}</h2>
          <p className="text-[14.5px] text-[#4a5272] max-md:hidden">{text}</p>
        </div>
        <span className={cn("shrink-0 rounded-full px-[10px] py-[3px] text-[13px] font-medium", count ? "bg-[#e3f7ea] text-[#0c7a34]" : "bg-[#f1f3f7] text-[#4a5272]")}>{count ? "Saytda ko'rinadi" : "Saytda yashirin"}</span>
      </div>
      <p className="mt-[10px] text-[14.5px] leading-[1.45] text-[#4a5272] md:hidden">{text}</p>
      <div className={cn("space-y-[12px]", count > 0 && "mt-[14px]")}>{children}</div>
      <button type="button" onClick={add} className={cn(softBtn, "mt-[12px] h-[44px] px-[18px] text-[15px]")}><Plus className="size-[18px]" />{addText}</button>
    </Card>
  );
}

/**
 * What a clinic site shows besides the services: its doctors, before and after photos and what patients said.
 * Only what the owner writes here goes to the site; an empty block stays hidden, so nothing is made up.
 */
export function ClinicSitePeople() {
  const { style, patchStyle, toast, online, published, slug, products } = useApp();
  const services = products.filter((one) => one.active && one.kind !== "mahsulot");
  const [people, setPeople] = useState<SitePeople>(() => ({ ...EMPTY, ...style.people }));
  const touch = useTouch();
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const change = (next: SitePeople) => { setPeople(next); setDirty(true); setError(""); };
  const doctor = (key: string, patch: Partial<SitePeople["doctors"][number]>) => change({ ...people, doctors: people.doctors.map((one) => (one.id === key ? { ...one, ...patch } : one)) });
  const shot = (key: string, patch: Partial<SitePeople["cases"][number]>) => change({ ...people, cases: people.cases.map((one) => (one.id === key ? { ...one, ...patch } : one)) });
  const review = (key: string, patch: Partial<SitePeople["reviews"][number]>) => change({ ...people, reviews: people.reviews.map((one) => (one.id === key ? { ...one, ...patch } : one)) });

  function save() {
    const doctors = people.doctors.map((one) => ({ ...one, name: one.name.trim(), job: one.job.trim(), years: one.years.replace(/\D/g, "").slice(0, 2) }));
    const cases = people.cases.map((one) => ({ ...one, title: one.title.trim() }));
    const reviews = people.reviews.map((one) => ({ ...one, name: one.name.trim(), text: one.text.trim() }));
    if (doctors.some((one) => !one.name)) { setError("Har bir shifokorning ismini yozing yoki qatorni o'chiring"); return; }
    if (cases.some((one) => !one.before || !one.after)) { setError("Har bir ish uchun «oldin» va «keyin» rasmini yuklang yoki qatorni o'chiring"); return; }
    if (reviews.some((one) => !one.name || !one.text)) { setError("Har bir fikrga bemor ismi va matnini yozing yoki qatorni o'chiring"); return; }
    const next = { doctors, cases, reviews };
    patchStyle({ people: next });
    touch();
    setPeople(next);
    setDirty(false);
    toast("success", published || online ? "Saqlandi. Saytda ko'rinishi uchun «Saytga chiqarish» ni bosing" : "Saqlandi");
  }

  return (
    <div className="mx-auto max-w-[920px] space-y-[16px] pb-[90px]">
      <PageHead icon={Globe} title="Saytdagi bo'limlar">
        {published && slug ? <Link href={`/s/${slug}`} target="_blank" className={cn(softBtn, "h-[44px] px-[18px] text-[15px] max-md:px-[13px]")} aria-label="Saytni ochish"><Globe className="size-[18px]" /><span className="max-md:hidden">Saytni ochish</span><span className="md:hidden">Sayt</span></Link> : null}
      </PageHead>

      <Block icon={UserRound} title="Shifokorlar" text="Klinikangiz shifokorlari: ism, mutaxassislik, tajriba va surat." count={people.doctors.length} add={() => change({ ...people, doctors: [...people.doctors, { id: id(), name: "", job: "", years: "", photo: "" }] })} addText="Shifokor qo'shish">
        {people.doctors.map((one, index) => (
          <div key={one.id} className="flex gap-[12px] rounded-[14px] border border-[#eef1f7] p-[12px] max-sm:flex-col">
            <Photo value={one.photo} set={(photo) => doctor(one.id, { photo })} label="Surat" />
            <div className="grid min-w-0 flex-1 gap-[10px] sm:grid-cols-2">
              <Field label="Ism familiya" must><input value={one.name} onChange={(event) => doctor(one.id, { name: event.target.value.slice(0, 60) })} placeholder="Masalan: Dr. Aziz Karimov" className={input} /></Field>
              <Field label="Mutaxassisligi"><input value={one.job} onChange={(event) => doctor(one.id, { job: event.target.value.slice(0, 60) })} placeholder="Masalan: Ortoped-stomatolog" className={input} /></Field>
              <Field label="Tajribasi (yil)"><input inputMode="numeric" value={one.years} onChange={(event) => doctor(one.id, { years: event.target.value.replace(/\D/g, "").slice(0, 2) })} placeholder="Masalan: 8" className={input} /></Field>
              <div className="flex items-end justify-end"><Remove label={`${one.name || `${index + 1}-shifokor`}ni o'chirish`} run={() => change({ ...people, doctors: people.doctors.filter((item) => item.id !== one.id) })} /></div>
              {services.length > 1 && people.doctors.length > 1 ? (
                <div className="sm:col-span-2"><p className="mb-[7px] text-[14.5px] font-medium">Qaysi xizmatlarni qiladi? <span className="font-normal text-[#4a5272]">Belgilanmasa, hammasini</span></p>
                  <div className="flex flex-wrap gap-[7px]">{services.map((item) => { const on = Boolean(one.services?.includes(item.id)); return <button key={item.id} type="button" aria-pressed={on} onClick={() => doctor(one.id, { services: on ? one.services!.filter((key) => key !== item.id) : [...(one.services ?? []), item.id] })} className={cn("min-h-[40px] rounded-[10px] border px-[12px] text-[14.5px]", on ? "border-[#0060FF] bg-[#e8f1ff] font-semibold text-[#0050d8]" : "border-[#e1e6f0]")}>{item.name}</button>; })}</div></div>
              ) : null}
            </div>
          </div>
        ))}
      </Block>

      <Block icon={Sparkles} title="Oldin va keyin" text="O'z bemorlaringizning davolashdan oldingi va keyingi rasmlari. Bemorning roziligi bilan yuklang." count={people.cases.length} add={() => change({ ...people, cases: [...people.cases, { id: id(), title: "", before: "", after: "" }] })} addText="Rasm juftligini qo'shish">
        {people.cases.map((one, index) => (
          <div key={one.id} className="rounded-[14px] border border-[#eef1f7] p-[12px]">
            <div className="grid grid-cols-2 gap-[10px]">
              <Photo wide value={one.before} set={(before) => shot(one.id, { before })} label="Oldin" />
              <Photo wide value={one.after} set={(after) => shot(one.id, { after })} label="Keyin" />
            </div>
            <div className="mt-[10px] flex items-end gap-[10px]">
              <Field label="Nima qilingan" className="flex-1"><input value={one.title} onChange={(event) => shot(one.id, { title: event.target.value.slice(0, 70) })} placeholder="Masalan: Breket, 14 oy" className={input} /></Field>
              <Remove label={`${index + 1}-juftlikni o'chirish`} run={() => change({ ...people, cases: people.cases.filter((item) => item.id !== one.id) })} />
            </div>
          </div>
        ))}
      </Block>

      <Block icon={MessageSquareText} title="Bemorlar fikri" text="Bemorlaringiz yozgan yoki aytgan haqiqiy fikrlar. O'ylab topilgan fikr yozmang." count={people.reviews.length} add={() => change({ ...people, reviews: [...people.reviews, { id: id(), name: "", text: "", date: "" }] })} addText="Fikr qo'shish">
        {people.reviews.map((one, index) => (
          <div key={one.id} className="grid gap-[10px] rounded-[14px] border border-[#eef1f7] p-[12px] sm:grid-cols-[220px_1fr_auto] sm:items-start">
            <Field label="Bemor ismi" must><input value={one.name} onChange={(event) => review(one.id, { name: event.target.value.slice(0, 40) })} placeholder="Masalan: Dilnoza R." className={input} /></Field>
            <Field label="Fikri" must><textarea value={one.text} onChange={(event) => review(one.id, { text: event.target.value.slice(0, 400) })} rows={3} placeholder="Bemor yozgan so'zlar" className={cn(input, "h-auto resize-y py-3")} /></Field>
            <div className="flex justify-end sm:pt-[30px]"><Remove label={`${index + 1}-fikrni o'chirish`} run={() => change({ ...people, reviews: people.reviews.filter((item) => item.id !== one.id) })} /></div>
          </div>
        ))}
      </Block>

      {error ? <p role="alert" className="text-[14.5px] font-medium text-[#d61f3a]">{error}</p> : null}
      {dirty ? <div className="sticky bottom-[calc(76px+env(safe-area-inset-bottom))] flex justify-end gap-[12px] md:bottom-4">
        <button type="button" disabled={!dirty} onClick={save} className={cn(mainBtn, "h-[50px] px-[28px] text-[16px] disabled:opacity-50 max-md:flex-1")}><Check className="size-[20px]" />Saqlash</button>
      </div> : null}
    </div>
  );
}
