"use client";

import { useAtir, useFood, useSalon, useShopPanel } from "@/lib/family";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Database, Copy, EllipsisVertical, Megaphone, Pencil, Percent, Plus, RefreshCw, Tag, Trash2, Truck, UserRound, X } from "lucide-react";
import { StoreShell } from "@/components/store-shell";
import { useApp } from "@/lib/data/store";
import type { Promo } from "@/lib/data/types";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { later } from "@/lib/later";

const AtirMarketing = later(() => import("@/components/atir-marketing").then((part) => part.AtirMarketing));
const FoodMarketing = later(() => import("@/components/food-marketing").then((part) => part.FoodMarketing));
const SalonMarketing = later(() => import("@/components/salon-marketing").then((part) => part.SalonMarketing));
const ShopDeals = later(() => import("@/components/shop-deals").then((part) => part.ShopDeals));

const year = { from: "01.12.2026", to: "31.12.2026", active: true };
const showcase: Promo[] = [
  { id: "pr1", code: "QISH20", type: "foiz", value: 20, used: 34, limit: 100, minOrder: 200000, newOnly: false, ...year },
  { id: "pr-chegirma", code: "CHEGIRMA50", type: "summa", value: 50000, used: 12, limit: 50, minOrder: 0, newOnly: false, ...year },
  { id: "pr-yetkaz", code: "YETKAZISH0", type: "yetkazish", value: 0, used: 78, limit: 200, minOrder: 0, newOnly: false, ...year },
  { id: "pr-yangi", code: "YANGI15", type: "foiz", value: 15, used: 5, limit: 100, minOrder: 0, newOnly: true, ...year },
  { id: "pr-loyal", code: "LOYAL30", type: "foiz", value: 30, used: 19, limit: 100, minOrder: 0, newOnly: false, ...year },
];
const blank = (): Promo => ({ id: "", code: "QISH20", type: "foiz", value: 20, used: 0, limit: 100, minOrder: 200000, newOnly: true, ...year });
const spaced = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const flip = (value: string, from: string, to: string) => value.split(from).reverse().join(to);
const digits = (value: string) => Number(value.replace(/\D/g, ""));
const kinds = [["foiz", "Foiz", Percent], ["summa", "Summa", Database], ["yetkazish", "Bepul yetkazish", Truck]] as const;
const look = { foiz: "bg-[#dcf9e2] text-[#0f9a3a]", summa: "bg-[#eee2ff] text-[#6b21d8]", yetkazish: "bg-[#d8f6fb] text-[#0a93ad]" };
const card = "rounded-[16px] border border-[#e3eaf6] bg-white shadow-[0_4px_18px_rgba(40,80,170,0.06)]";
const cols = "grid grid-cols-[168px_172px_139px_153px_121px_1fr] items-center";
const input = "flex h-[42px] items-center overflow-hidden rounded-[10px] border border-[#cfd9ea] bg-white text-[18px] tracking-[-0.02em] text-ink focus-within:border-primary";
const fade = "linear-gradient(90deg,transparent,black 8%,black 88%,transparent)";

function Toggle({ on, set, label, w = 39 }: { on: boolean; set: (on: boolean) => void; label: string; w?: number }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)} className={cn("relative shrink-0 rounded-full transition-colors", on ? "bg-primary" : "bg-[#c8d1e2]")} style={{ width: w, height: w * 0.6 }}>
      <span className="absolute left-0 top-[2.500px] rounded-full bg-white transition-transform" style={{ width: w * 0.6 - 5, height: w * 0.6 - 5, transform: `translateX(${on ? w * 0.4 + 2 : 3}px)` }} />
    </button>
  );
}

function Field({ label, need, children }: { label: string; need?: boolean; children: ReactNode }) {
  return <div className="mt-[13px]"><span className="mb-[5px] block text-[16px] font-medium tracking-[-0.025em] text-ink">{label}{need ? <span className="text-danger"> *</span> : null}</span>{children}</div>;
}

function Promos() {
  const params = useSearchParams();
  const router = useRouter();
  const { own, promos, upsertPromo, removePromo, newId, toast, addSection, sections } = useApp();
  const [rows, setRows] = useState(own ? promos : showcase);
  const seeded = useRef(false);
  useEffect(() => {
    if (seeded.current || own) return;
    seeded.current = true;
    showcase.forEach((promo) => upsertPromo(promo));
  }, [upsertPromo, own]);
  const [tab, setTab] = useState(params.get("tab") === "aksiya" ? "aksiya" : "promo");
  const [banner, setBanner] = useState(true);
  const [open, setOpen] = useState(true);
  const [draft, setDraft] = useState<Promo>(blank);
  const [page, setPage] = useState(1);
  const [menu, setMenu] = useState("");
  const pages = Math.max(1, Math.ceil(rows.length / 5));

  const copy = (code: string) => navigator.clipboard.writeText(code).then(() => toast("success", `${code} nusxalandi`), () => toast("info", code));
  function save() {
    const code = draft.code.trim();
    if (code.length < 3) return toast("error", "Kod kamida 3 ta belgi bo'lsin");
    if (draft.type !== "yetkazish" && (draft.value <= 0 || (draft.type === "foiz" && draft.value > 100))) return toast("error", "Chegirma qiymatini to'g'ri kiriting");
    if (flip(draft.from, ".", "-") > flip(draft.to, ".", "-")) return toast("error", "Muddat noto'g'ri");
    const old = rows.find((row) => row.id === draft.id) ?? rows.find((row) => row.code === code);
    const promo = { ...draft, code, id: old?.id ?? newId("pr"), used: old?.used ?? 0 };
    upsertPromo(promo);
    setRows(old ? rows.map((row) => (row.id === old.id ? promo : row)) : [promo, ...rows]);
    if (!old) setPage(1);
    toast("success", old ? `${code} yangilandi` : `${code} saqlandi`);
  }
  function remove(promo: Promo) {
    removePromo(promo.id);
    const rest = rows.filter((row) => row.id !== promo.id);
    setRows(rest);
    setPage(Math.min(page, Math.max(1, Math.ceil(rest.length / 5))));
    if (draft.id === promo.id) setDraft(blank());
    setMenu("");
    toast("success", `${promo.code} o'chirildi`);
  }
  function addBanner() {
    addSection({ id: newId("s"), type: "promo", label: "Aksiya banneri", hidden: false, data: { title: "Qishki chegirma", text: "QISH20 kodi bilan −20%", button: "Xarid qilish" } }, sections.find((section) => section.type === "hero")?.id);
    toast("success", "Banner saytga qo'shildi");
    setBanner(false);
  }

  return (
    <StoreShell title="Aksiyalar" subtitle="Chegirmalar, promo-kodlar va maxsus takliflarni boshqaring.">
      <div className="flex h-full min-h-0 max-lg:flex-col">
        <div className="min-w-0 flex-1 overflow-y-auto px-[24px] pb-[40px] pt-[22px] max-lg:flex-none max-lg:px-[12px]">
          {banner ? (
            <section className="relative flex min-h-[141px] items-center overflow-hidden rounded-[15px] border border-[#d7e4fa] bg-[linear-gradient(90deg,#e6effe,#eaf2ff_60%,#dce8fd)] pl-[208px] pr-[70px] max-lg:flex-col max-lg:items-start max-lg:gap-[10px] max-lg:p-[18px] max-lg:pr-[44px]">
              <svg viewBox="0 0 300 140" className="absolute bottom-0 right-0 h-full" aria-hidden><path d="M0 140c70-50 130 0 190-55 30-28 60-55 110-60v115z" fill="#cbdefb" opacity="0.55" /></svg>
              <img src="/design/ph/pr-win.jpg" alt="" className="absolute left-[13px] top-[3px] h-[135px] w-[174px] mix-blend-multiply max-lg:hidden" style={{ maskImage: fade, WebkitMaskImage: fade }} />
              <div className="relative flex-1 max-lg:flex-none"><b className="text-[20px] font-semibold tracking-[-0.045em] text-ink">Aksiya banneri saytga qo&apos;shilganmi?</b><p className="mt-[4px] max-w-[350px] text-[17px] leading-[1.4] tracking-[-0.03em] text-body">Asosiy sahifada aksiyangizni e&apos;lon qiling va sotuvlarni oshiring.</p></div>
              <button type="button" onClick={addBanner} className="relative flex h-[48px] items-center gap-[11px] whitespace-nowrap rounded-[11px] bg-primary px-[19px] text-[17.500px] font-medium tracking-[-0.03em] text-white"><Plus className="size-[21px]" />Bannerni qo&apos;shish</button>
              <button type="button" aria-label="Yopish" onClick={() => setBanner(false)} className="absolute right-[22px] top-[15px] text-ink"><X className="size-[22px]" /></button>
            </section>
          ) : null}

          <div className={cn("flex h-[61px] border-b border-[#e3eaf6]", banner && "mt-[21px]")}>
            {([["aksiya", "Aksiyalar", Megaphone], ["promo", "Promo-kodlar", Tag]] as const).map(([id, label, Icon]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={cn("relative flex items-center gap-[14px] whitespace-nowrap rounded-t-[13px] px-[27px] text-[19px] tracking-[-0.035em] max-lg:px-[14px] max-lg:text-[16px]", tab === id ? "border border-b-0 border-[#e3eaf6] bg-white font-semibold text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[4px] after:bg-primary" : "font-medium text-body")}><Icon className="size-[26px]" strokeWidth={1.8} />{label}</button>)}
          </div>

          {tab === "aksiya" ? (
            <section className={cn(card, "mt-[9px] p-[26px]")}>
              <h2 className="text-[24px] font-bold tracking-[-0.045em] text-ink">Sayt aksiyalari</h2><p className="mt-[3px] text-[17px] text-body">Banner va chegirma bloklari saytning asosiy sahifasida chiqadi.</p>
              <div className="mt-[20px] grid gap-[16px] md:grid-cols-2"><button type="button" onClick={() => router.push("/studio")} className="rounded-[14px] border border-[#e3eaf6] p-[20px] text-left"><b className="text-[19px] font-semibold text-ink">Qishki chegirma −20%</b><span className="mt-[6px] block text-[15.500px] text-body">01.12.2026 – 31.12.2026 · Asosiy sahifa banneri</span></button><button type="button" onClick={addBanner} className="flex min-h-[94px] items-center justify-center gap-[10px] rounded-[14px] border border-dashed border-[#8cb3fb] bg-[#f5f9ff] text-[17px] font-medium text-primary"><Plus className="size-[21px]" />Yangi aksiya qo&apos;shish</button></div>
            </section>
          ) : (
            <section className={cn(card, "mt-[9px] px-[14px] pb-[26px]")}>
              <div className="flex items-center gap-[19px] px-[6px] pt-[19px] max-lg:flex-wrap"><Tag className="size-[38px] shrink-0 text-primary" strokeWidth={1.8} /><div className="min-w-0 flex-1 pl-[2px]"><h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.045em] text-ink">Promo-kodlar</h2><p className="text-[16.500px] tracking-[-0.03em] text-body">Mijozlarga chegirma, sovg&apos;a yoki bepul yetkazish bering.</p></div><button type="button" onClick={() => { setDraft({ ...blank(), code: "" }); setOpen(true); }} className="flex h-[47px] max-sm:w-full max-sm:justify-center items-center gap-[12px] whitespace-nowrap rounded-[11px] bg-primary px-[22px] text-[17.500px] font-medium tracking-[-0.03em] text-white"><Plus className="size-[21px]" />Yangi promo-kod</button></div>
              <div className="mt-[22px] overflow-x-auto rounded-[13px] border border-[#e3eaf6]">
                <div className="min-w-[853px] text-[16px] tracking-[-0.03em] text-ink">
                  <div className={cn(cols, "h-[41px] bg-[#f8faff] font-medium")}>{["Kod", "Turi", "Ishlatilgan", "Muddat", "Holat", "Amallar"].map((label, index) => <span key={label} className={index ? "" : "pl-[16px]"}>{label}</span>)}</div>
                  {rows.slice((page - 1) * 5, page * 5).map((promo) => {
                    const [, label, Icon] = kinds.find(([id]) => id === promo.type) ?? kinds[0];
                    return (
                      <div key={promo.id} className={cn(cols, "h-[64.500px] border-t border-[#e8eef8]")}>
                        <span className="ml-[12px] flex h-[36px] w-[142px] items-center justify-between gap-[6px] rounded-[9px] bg-[#eaf0fd] px-[11px] text-[15px] font-semibold"><span className="truncate">{promo.code}</span><button type="button" aria-label={`${promo.code} nusxa olish`} onClick={() => copy(promo.code)}><Copy className="size-[17px]" strokeWidth={1.8} /></button></span>
                        <span className="flex items-center gap-[13px]"><span className={cn("grid size-[37px] shrink-0 place-items-center rounded-[10px]", look[promo.type])}><Icon className="size-[21px]" strokeWidth={2} /></span><span className="whitespace-nowrap text-[15.500px] font-medium leading-[1.4]">{label}{promo.type === "yetkazish" ? null : <span className="block font-normal text-body">−{promo.type === "foiz" ? `${promo.value}%` : som(promo.value)}</span>}</span></span>
                        <span className="font-medium">{promo.used} / {promo.limit}<span className="mt-[6px] block h-[7px] w-[101px] overflow-hidden rounded-full bg-[#dce4f2]"><span className="block h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (promo.used / promo.limit) * 100)}%` }} /></span></span>
                        <span className="flex items-center gap-[10px] whitespace-nowrap font-medium"><CalendarDays className="size-[21px]" strokeWidth={1.7} />{promo.from.slice(0, 5)} – {promo.to.slice(0, 5)}</span>
                        <span className="flex items-center gap-[9px]"><Toggle on={promo.active} label={promo.code} set={(active) => { const next = { ...promo, active }; upsertPromo(next); setRows(rows.map((row) => (row.id === promo.id ? next : row))); }} /><span className={cn("rounded-[8px] px-[9px] text-[15px] font-medium leading-[30px]", promo.active ? "bg-[#dcf9e2] text-[#0c7a34]" : "bg-[#e9edf5] text-body")}>{promo.active ? "Faol" : "O'chiq"}</span></span>
                        <span className="relative flex items-center gap-[13px] pl-[1px]">
                          <button type="button" aria-label="Tahrirlash" onClick={() => { setDraft(promo); setOpen(true); }}><Pencil className="size-[20px]" strokeWidth={1.8} /></button><button type="button" aria-label="O'chirish" onClick={() => remove(promo)} className="text-danger"><Trash2 className="size-[20px]" strokeWidth={1.9} /></button><button type="button" aria-label="Yana" aria-expanded={menu === promo.id} onClick={() => setMenu(menu === promo.id ? "" : promo.id)}><EllipsisVertical className="size-[20px]" strokeWidth={2.4} /></button>
                          {menu === promo.id ? <span className="absolute right-[30px] top-[-10px] z-20 flex w-[150px] flex-col rounded-[11px] border border-[#e3eaf6] bg-white p-[4px] text-[15px] shadow-[0_10px_30px_rgba(20,50,120,0.16)] [&_button]:rounded-[8px] [&_button]:px-[11px] [&_button]:py-[5px] [&_button]:text-left hover:[&_button]:bg-[#f0f5fe]"><button type="button" onClick={() => { copy(promo.code); setMenu(""); }}>Nusxa olish</button><button type="button" onClick={() => router.push("/m/p/81/3")}>Ulashish</button></span> : null}
                        </span>
                      </div>
                    );
                  })}
                  {rows.length ? null : <p className="border-t border-[#e8eef8] py-[50px] text-center text-body">Hali promo-kod yo&apos;q</p>}
                </div>
              </div>
              <div className="mt-[23px] flex items-center justify-between px-[7px] text-[16.500px] tracking-[-0.025em] text-ink">Jami: {rows.length} ta promo-kod
                <span className="flex gap-[9px] [&>button]:grid [&>button]:size-[37px] [&>button]:place-items-center [&>button]:rounded-[10px] [&>button]:border [&>button]:border-[#e0e8f5]"><button type="button" aria-label="Oldingi" disabled={page < 2} onClick={() => setPage(page - 1)}><ChevronLeft className="size-[21px]" /></button>{Array.from({ length: pages }, (_, index) => <button key={index} type="button" onClick={() => setPage(index + 1)} className={cn("text-[17px] font-medium", page === index + 1 && "!border-primary bg-primary text-white")}>{index + 1}</button>)}<button type="button" aria-label="Keyingi" disabled={page >= pages} onClick={() => setPage(page + 1)}><ChevronRight className="size-[21px]" /></button></span>
              </div>
            </section>
          )}
        </div>

        {open ? (
          <aside className="relative flex w-[474px] shrink-0 flex-col overflow-y-auto rounded-t-[17px] border border-[#e3eaf6] bg-white px-[23px] pb-[49px] shadow-[-6px_0_24px_rgba(40,80,170,0.06)] max-lg:w-full max-lg:px-[14px]">
            <div className="-mx-[23px] flex items-center gap-[14px] border-b border-[#e8eef8] px-[23px] pb-[18px] pt-[20px] max-lg:-mx-[14px]"><Tag className="size-[31px] text-primary" strokeWidth={1.9} /><h2 className="flex-1 text-[27px] font-bold tracking-[-0.05em] text-ink max-sm:text-[22px]">{draft.id ? "Promo-kodni tahrirlash" : "Yangi promo-kod"}</h2><button type="button" aria-label="Yopish" onClick={() => setOpen(false)} className="text-ink"><X className="size-[25px]" /></button></div>
            <Field label="Kod" need><div className="flex gap-[11px]"><span className={cn(input, "min-w-0 flex-1")}><input value={draft.code} placeholder="QISH20" aria-label="Kod" onChange={(event) => setDraft({ ...draft, code: event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "") })} className="h-full w-full min-w-0 px-[19px] outline-none" /></span><button type="button" onClick={() => setDraft({ ...draft, code: `MODA${Math.floor(100 + Math.random() * 900)}` })} className="flex h-[42px] items-center gap-[10px] whitespace-nowrap rounded-[10px] border border-[#cfdff9] bg-[#f5f9ff] px-[15px] text-[16px] font-medium tracking-[-0.04em] text-primary"><RefreshCw className="size-[19px]" />Tasodifiy yaratish</button></div></Field>
            <Field label="Chegirma turi" need><div className="flex h-[46px] rounded-[11px] border border-[#dfe7f4] bg-white">{kinds.map(([id, label, Icon]) => <button key={id} type="button" aria-pressed={draft.type === id} onClick={() => setDraft({ ...draft, type: id, value: id === "foiz" ? 20 : id === "summa" ? 50000 : 0 })} className={cn("flex items-center justify-center gap-[10px] whitespace-nowrap border-r border-[#e8eef8] text-[16px] font-medium tracking-[-0.045em] last:border-0 max-sm:gap-[5px] max-sm:text-[13.500px]", id === "yetkazish" ? "flex-[1.25]" : "flex-1", draft.type === id ? "rounded-[10px] bg-primary text-white" : "text-ink")}><Icon className="size-[22px]" strokeWidth={1.9} />{label}</button>)}</div></Field>
            {draft.type === "yetkazish" ? null : <Field label="Chegirma qiymati" need><span className={input}><input value={spaced(draft.value)} inputMode="numeric" aria-label="Chegirma qiymati" onChange={(event) => setDraft({ ...draft, value: digits(event.target.value) })} className="h-full min-w-0 flex-1 px-[19px] outline-none" /><span className="grid h-full min-w-[50px] place-items-center border-l border-[#dfe7f4] bg-[#f5f8fe] px-[13px] text-[17px]">{draft.type === "foiz" ? "%" : "so'm"}</span></span></Field>}
            <Field label="Eng kam buyurtma summasi"><span className={input}><input value={spaced(draft.minOrder)} inputMode="numeric" aria-label="Eng kam buyurtma summasi" onChange={(event) => setDraft({ ...draft, minOrder: digits(event.target.value) })} className="h-full min-w-0 flex-1 px-[19px] outline-none" /><span className="grid h-full w-[69px] place-items-center border-l border-[#dfe7f4] bg-[#f5f8fe] text-[17px]">so&apos;m</span></span></Field>
            <Field label="Necha marta ishlatish mumkin?"><span className={input}><input value={draft.limit} inputMode="numeric" aria-label="Limit" onChange={(event) => setDraft({ ...draft, limit: Math.max(1, digits(event.target.value)) })} className="h-full min-w-0 flex-1 px-[19px] outline-none" /><span className="flex flex-col px-[12px]"><button type="button" aria-label="Ko'paytirish" onClick={() => setDraft({ ...draft, limit: draft.limit + 1 })}><ChevronUp className="size-[17px]" strokeWidth={2.3} /></button><button type="button" aria-label="Kamaytirish" onClick={() => setDraft({ ...draft, limit: Math.max(1, draft.limit - 1) })}><ChevronDown className="size-[17px]" strokeWidth={2.3} /></button></span></span></Field>
            <Field label="Amal qilish muddati" need><span className={cn(input, "gap-[13px] px-[16px]")}><CalendarDays className="size-[22px]" strokeWidth={1.8} />{(["from", "to"] as const).map((key, index) => <span key={key} className="contents">{index ? "–" : null}<label className="relative cursor-pointer">{draft[key]}<input type="date" value={flip(draft[key], ".", "-")} aria-label={index ? "Tugashi" : "Boshlanishi"} onClick={(event) => event.currentTarget.showPicker?.()} onChange={(event) => event.target.value && setDraft({ ...draft, [key]: flip(event.target.value, "-", ".") })} className="absolute inset-0 size-full cursor-pointer opacity-0" /></label></span>)}</span></Field>
            <div className="-mx-[4px] mt-[21px] flex min-h-[84px] shrink-0 items-start gap-[14px] rounded-[14px] border border-[#e3eaf6] bg-[#f7faff] px-[15px] py-[15px]"><UserRound className="mt-[2px] size-[25px] shrink-0 text-ink" strokeWidth={1.8} /><span className="min-w-0 flex-1 text-[13px] tracking-[-0.05em] text-body lg:whitespace-nowrap"><b className="mb-[4px] block text-[17.500px] font-medium text-ink">Faqat yangi mijozlar uchun</b>Bu promo-kod faqat birinchi buyurtma uchun ishlaydi.</span><Toggle on={draft.newOnly} set={(newOnly) => setDraft({ ...draft, newOnly })} label="Faqat yangi mijozlar uchun" w={49} /></div>
            <button type="button" onClick={save} className="mt-auto flex h-[53px] shrink-0 items-center justify-center gap-[13px] rounded-[12px] bg-primary text-[20px] font-medium tracking-[-0.03em] text-white max-lg:mt-[20px]"><Check className="size-[26px]" />Saqlash</button>
          </aside>
        ) : null}
      </div>
    </StoreShell>
  );
}

export default function PromosPage() {
  const [food, salon, atir, shop] = [useFood(), useSalon(), useAtir(), useShopPanel()];
  return atir ? <AtirMarketing /> : food ? <FoodMarketing /> : salon ? <SalonMarketing /> : shop ? <ShopDeals /> : <Suspense fallback={null}><Promos /></Suspense>;
}
