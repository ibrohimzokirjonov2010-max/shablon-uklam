"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarCheck, CalendarDays, CalendarPlus, CircleAlert, CircleCheck, Clock, Crown, MessageCircle, MessageSquare, Pencil, Plus, RefreshCw, Scissors, Send, Star, Tag, User, Users, X, Zap, Bell, type LucideIcon } from "lucide-react";
import { Choice, Face, Toggle, digits, spaced } from "./food-kit";
import { field, mainButton, softButton } from "./salon-admin";
import { useApp } from "@/lib/data/store";
import { bookingOf } from "@/lib/booking";
import { useSite } from "@/lib/own";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { SOURCES, clock, dateOf, fullDate, longTime, mins, minutesOf, nameOf, priceNow, shift, until, useClients, useSalonData, type Channel, type Client, type Source, type Visit } from "@/lib/salon";

const CHANNELS: [Channel, string, LucideIcon][] = [["telegram", "Telegram orqali", Send], ["sms", "SMS orqali", MessageSquare], ["whatsapp", "WhatsApp orqali", MessageCircle]];
const LENGTHS = [15, 30, 45, 60, 75, 90, 105, 120, 150, 180, 240, 300];

/** A window over the page: Escape and a click outside close it. */
export function Sheet({ label, close, children, className }: { label: string; close: () => void; children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLElement>(null);
  const shut = useRef(close);
  useEffect(() => { shut.current = close; });
  useEffect(() => {
    box.current?.focus();
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") shut.current(); };
    document.addEventListener("keydown", key);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = old; };
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#3b1f3f]/45 md:items-center md:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={cn("my-auto w-full bg-[#fffaff] text-ink shadow-[0_30px_80px_rgba(60,10,60,.3)] outline-none max-md:min-h-full md:rounded-[22px]", className)}>{children}</section>
    </div>
  );
}
export function SheetHead({ icon: Icon, title, sub, close }: { icon: LucideIcon; title: string; sub: string; close: () => void }) {
  return <header className="flex items-center gap-[16px]"><span className="grid size-[60px] shrink-0 place-items-center rounded-[16px] bg-[#fbe1f6] text-[#9c1c86] max-md:size-[50px]"><Icon className="size-[33px]" strokeWidth={1.8} /></span><div className="min-w-0 flex-1"><h2 className="text-[24px] font-bold leading-[1.25] tracking-[-0.035em]">{title}</h2><p className="text-[15.5px] text-[#4a4f73]">{sub}</p></div><button type="button" aria-label="Yopish" onClick={close} className="grid size-[44px] shrink-0 place-items-center rounded-full hover:bg-[#fbe9f8]"><X className="size-[24px]" /></button></header>;
}
export function Label({ icon: Icon, text, hint, children }: { icon?: LucideIcon; text: string; hint?: string; children: React.ReactNode }) {
  return <div className="min-w-0"><div className="mb-[8px] flex items-center gap-[10px] text-[16px] font-semibold tracking-[-0.02em]">{Icon ? <Icon className="size-[20px] text-[#a3208d]" strokeWidth={1.9} /> : null}{text}{hint ? <span className="font-normal text-muted">{hint}</span> : null}</div>{children}</div>;
}

type Draft = Omit<Visit, "price"> & { price: string };

export function VisitDialog({ visit, start, data, clients, close }: { visit?: Visit; /** Date, time, master or person already known. */ start?: Partial<Visit>; data: ReturnType<typeof useSalonData>; clients: Client[]; close: () => void }) {
  const { toast, style } = useApp();
  const { services, masters, today, now, salon } = data;
  const people = useClients(data.visits, today);
  const blank = (): Draft => {
    const at = Math.ceil((new Date(now).getHours() * 60 + new Date(now).getMinutes()) / 30) * 30;
    return { id: data.newId("v"), date: today, time: clock(Math.min(Math.max(at, 540), 1260)), minutes: 60, master: masters.length === 1 ? masters[0].id : "", parts: [], name: "", phone: "", note: "", state: "kutilmoqda", source: "Telefon", remind: ["telegram"], made: new Date().toISOString(), ...start, price: "" };
  };
  const [draft, setDraft] = useState<Draft>(() => (visit ? { ...visit, date: visit.date || today, time: visit.time || "10:00", price: visit.price ? String(visit.price) : "" } : blank()));
  const [picked, setPicked] = useState(Boolean(visit?.phone || start?.phone));
  const [remind, setRemind] = useState(visit ? visit.remind.length > 0 : true);
  const [series, setSeries] = useState(0);
  const [error, setError] = useState("");
  const set = (patch: Partial<Draft>) => { setDraft((old) => ({ ...old, ...patch })); setError(""); };
  const client = clients.find((one) => one.phone === showPhone(cleanPhone(draft.phone)));
  const word = draft.name.trim().toLowerCase();
  const typed = draft.phone.replace(/\D/g, "").slice(3);
  const found = picked || (word.length < 2 && typed.length < 3) ? [] : clients.filter((one) => (word.length >= 2 && one.name.toLowerCase().includes(word)) || (typed.length >= 3 && one.phone.replace(/\D/g, "").includes(typed))).slice(0, 4);
  const master = masters.find((one) => one.id === draft.master);
  const clash = data.busy({ ...draft, id: draft.id });
  const off = master && (mins(draft.time) < mins(master.from) || mins(draft.time) + draft.minutes > mins(master.to));
  const rest = master?.lunch && mins(draft.time) < mins(master.lunch) + 60 && mins(draft.time) + draft.minutes > mins(master.lunch);
  const site = useSite();
  const hours = bookingOf(style, site.hours).week[(dateOf(draft.date || today).getDay() + 6) % 7];
  const closed = !hours[0];
  const [openAt, shutAt] = closed ? [540, 1200] : [mins(hours[0]), mins(hours[1]) || 1440];
  const times = [...new Set([...Array.from({ length: Math.max(1, Math.ceil((shutAt - openAt) / 15)) }, (_, index) => clock(openAt + index * 15)), draft.time])].sort();
  const visitsDone = client?.came.length ?? 0;
  const prize = salon.loyal.every > 0 && client && (visitsDone + 1) % salon.loyal.every === 0 ? salon.loyal.percent : 0;
  const price = digits(draft.price);
  const service = draft.parts.length === 1 ? draft.parts[0].name : "";
  const pickService = (name: string) => {
    const one = services.find((item) => item.name === name);
    if (!one) return;
    set({ parts: [{ name, price: priceNow(one) }], price: priceNow(one) ? String(priceNow(one)) : "", minutes: minutesOf(one), master: one.masters?.length === 1 ? one.masters[0] : draft.master });
  };

  const save = (again: boolean) => {
    const phone = showPhone(cleanPhone(draft.phone));
    if (!draft.name.trim()) { setError("Mijoz ismini yozing"); return; }
    if (!phone) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (!draft.parts.length) { setError("Xizmatni tanlang"); return; }
    if (!draft.date || !draft.time) { setError("Sana va vaqtni tanlang"); return; }
    if (clash) { setError(`${master?.name} bu vaqtda band: ${clash.name}, ${clash.time} – ${until(clash)}`); return; }
    const parts = draft.parts.length === 1 ? [{ ...draft.parts[0], price }] : draft.parts;
    const ready: Visit = { ...draft, name: draft.name.trim(), phone, parts, price, remind: remind ? draft.remind : [], fresh: visit?.fresh };
    let skipped = 0;
    let ok = data.save(ready);
    for (let turn = 1; turn <= series; turn += 1) {
      const next = { ...ready, id: data.newId("v"), date: shift(ready.date, turn * 7), state: "kutilmoqda" as const, reminded: false };
      if (data.busy(next)) skipped += 1;
      else ok = data.save(next) && ok;
    }
    if (!ok) { setError("Brauzerda joy qolmadi, yozilish saqlanmadi"); return; }
    toast(skipped ? "info" : "success", skipped ? `Saqlandi, lekin ${skipped} ta haftada usta band edi` : series ? `${series + 1} ta yozilish saqlandi` : "Yozilish saqlandi");
    if (!again) { close(); return; }
    setDraft({ ...blank(), date: ready.date });
    setPicked(false);
    setSeries(0);
  };
  const markVip = () => {
    const phone = showPhone(cleanPhone(draft.phone));
    if (!draft.name.trim() || !phone) { setError("Avval mijozning ismi va telefonini yozing"); return; }
    const old = client ?? { name: draft.name.trim(), phone, birthday: "", sex: "" as const, address: "", note: "", bonus: 0, discount: 0, news: false, added: new Date().toISOString(), level: "oddiy" as const };
    const guest = { name: old.name, phone, birthday: old.birthday, sex: old.sex, address: old.address, note: old.note, bonus: old.bonus, discount: old.discount, news: old.news, added: old.added };
    people.save({ ...guest, level: old.level === "vip" ? "oddiy" : "vip" });
  };
  const vip = client?.level === "vip";
  const row = (Icon: LucideIcon, label: string, value: React.ReactNode) => <div className="flex min-h-[46px] items-center gap-[13px] text-[16px] tracking-[-0.02em]"><Icon className="size-[21px] shrink-0 text-[#a3208d]" strokeWidth={1.8} /><span className="w-[92px] shrink-0 text-[#4a4f73]">{label}</span><span className="min-w-0 flex-1">{value}</span></div>;

  return (
    <Sheet label={visit ? "Yozilishni tahrirlash" : "Yangi yozilish"} close={close} className="p-[24px] max-md:p-[16px] md:max-w-[1150px]">
      <form noValidate onSubmit={(event) => { event.preventDefault(); save(false); }}>
        <SheetHead icon={visit ? CalendarCheck : CalendarPlus} title={visit ? `Yozilish${visit.number ? ` #${visit.number}` : ""}` : "Yangi yozilish"} sub="Mijozni xizmatga yozing va vaqtni belgilang." close={close} />
        <div className="mt-[16px] grid gap-[22px] lg:grid-cols-[688fr_390fr]">
          <div className="space-y-[18px] rounded-[16px] bg-white p-[18px] shadow-[0_2px_16px_rgba(150,60,140,.06)]">
            <Label icon={Users} text="Mijoz">
              {picked ? (
                <div className="flex min-h-[66px] items-center gap-[14px] rounded-[12px] border border-[#e9d9e8] px-[18px]"><Face name={draft.name} size={50} /><span className="min-w-0 leading-[1.35]"><b className="block truncate text-[16.5px] font-semibold">{draft.name}</b><span className="text-[15px] text-[#4a4f73]">{draft.phone}</span></span>{vip ? <span className="inline-flex h-[29px] items-center gap-1.5 rounded-full bg-[#ffe3ec] px-3 text-[14px] font-semibold text-[#c2185b]"><Crown className="size-[15px]" /> VIP</span> : null}<button type="button" aria-label="Boshqa mijoz" onClick={() => { setPicked(false); set({ name: "", phone: "" }); }} className="ml-auto grid size-[42px] place-items-center rounded-full hover:bg-[#fbe9f8]"><X className="size-[20px]" /></button></div>
              ) : (
                <div className="relative grid gap-[10px] sm:grid-cols-2">
                  <input name="mijoz" aria-label="Mijoz ismi" autoComplete="off" maxLength={80} placeholder="Mijoz ismi" value={draft.name} onChange={(event) => set({ name: event.target.value })} className={cn(field, "h-[50px]")} />
                  <input name="telefon" aria-label="Telefon" autoComplete="off" {...phoneField(draft.phone, (phone) => set({ phone }))} className={cn(field, "h-[50px]")} />
                  {found.length ? <div className="absolute inset-x-0 top-[calc(100%+4px)] z-20 rounded-[13px] border border-[#f0dfee] bg-white p-1.5 shadow-[0_16px_40px_rgba(90,20,80,.18)]">{found.map((one) => <button key={one.phone} type="button" data-found onClick={() => { set({ name: one.name, phone: one.phone }); setPicked(true); }} className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left hover:bg-[#fdeefb]"><Face name={one.name} size={36} /><span className="flex-1 text-[15.5px] font-medium">{one.name}</span><span className="text-[14.5px] text-muted">{one.phone}</span></button>)}</div> : null}
                </div>
              )}
            </Label>
            <div className="grid gap-[18px] sm:grid-cols-[395fr_237fr]">
              <Label icon={Scissors} text="Xizmat"><Choice label="Xizmat" value={service} set={pickService} options={[...(service ? [] : [["", draft.parts.length ? nameOf({ ...draft, price }) : "Xizmatni tanlang"] as const]), ...(service && !services.some((one) => one.name === service) ? [[service, service] as const] : []), ...services.map((one) => [one.name, one.name] as const)]} className="h-[56px]" /></Label>
              <Label icon={Tag} text="Narx"><span className={cn(field, "flex h-[56px] items-center gap-2")}><input name="narx" aria-label="Narx" inputMode="numeric" placeholder="0" value={spaced(price)} onChange={(event) => set({ price: String(digits(event.target.value) || "") })} className="w-full min-w-0 bg-transparent font-medium outline-none" /><span className="text-muted">so&apos;m</span></span></Label>
            </div>
            <div className="grid gap-[18px] sm:grid-cols-[352fr_264fr]">
              <Label icon={Users} text="Usta"><Choice label="Usta" value={draft.master} set={(id) => set({ master: id })} options={[["", masters.length ? "Usta tanlanmagan" : "Avval sozlamalarda usta qo'shing"], ...masters.map((one) => [one.id, `${one.name} — ${one.job}`] as const)]} className="h-[56px]" /></Label>
              <Label icon={Clock} text="Davomiyligi"><Choice label="Davomiyligi" value={String(draft.minutes)} set={(value) => set({ minutes: Number(value) })} options={[...new Set([...LENGTHS, draft.minutes])].sort((a, b) => a - b).map((one) => [String(one), longTime(one)] as const)} className="h-[56px]" /></Label>
            </div>
            <Label icon={CalendarDays} text="Sana va vaqt"><div className="grid gap-[18px] sm:grid-cols-[352fr_280fr]"><input name="sana" aria-label="Sana" type="date" value={draft.date} onChange={(event) => set({ date: event.target.value })} className={cn(field, "h-[52px]")} /><Choice label="Vaqt" icon={Clock} value={draft.time} set={(time) => set({ time })} options={times.map((time) => [time, `${time} – ${until({ time, minutes: draft.minutes })}`] as const)} className="h-[52px]" /></div></Label>
            <div className="rounded-[13px] bg-[#fdf7fd] p-[14px]">
              <div className="flex items-center gap-[13px]"><span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[#fbe1f6] text-[#a3208d]"><Bell className="size-[20px]" /></span><div className="flex-1"><b className="text-[16px] font-semibold">Mijozga eslatma yuborish</b><p className="text-[14px] text-[#4a4f73]">Bir kun oldin panelda tayyor xabar chiqadi, bir bosishda yuborasiz.</p></div><Toggle on={remind} set={setRemind} title="" name="Mijozga eslatma yuborish" /></div>
              {remind ? <div className="mt-[10px] flex flex-wrap gap-x-[30px] gap-y-2 pl-[6px]">{CHANNELS.map(([id, text, Icon]) => <label key={id} className="flex min-h-[32px] cursor-pointer items-center gap-[10px] text-[15px]"><input type="checkbox" checked={draft.remind.includes(id)} onChange={(event) => set({ remind: event.target.checked ? [...draft.remind, id] : draft.remind.filter((one) => one !== id) })} className="size-[20px] accent-[#9c1c86]" /><Icon className="size-[19px]" strokeWidth={1.8} />{text}</label>)}</div> : null}
            </div>
            <div className="grid gap-[18px] sm:grid-cols-[1fr_200px]">
              <Label icon={Pencil} text="Izoh" hint="(ixtiyoriy)"><div className="relative"><textarea name="izoh" aria-label="Izoh" maxLength={200} placeholder="Masalan: Rangni oldingi kabi qilish, allergiya yo'q." value={draft.note} onChange={(event) => set({ note: event.target.value })} className={cn(field, "block h-[78px] resize-none pb-5 pt-2.5")} /><span className="absolute bottom-2 right-3 text-[13px] text-muted">{draft.note.length} / 200</span></div></Label>
              <Label text="Qayerdan keldi"><Choice label="Qayerdan keldi" value={draft.source} set={(source) => set({ source: source as Source })} options={SOURCES.map((one) => [one, one] as const)} className="h-[46px]" /></Label>
            </div>
          </div>
          <div className="space-y-[18px]">
            <div className="overflow-hidden rounded-[16px] border border-[#f5e3f3] bg-white"><h3 className="flex h-[58px] items-center gap-[12px] bg-[#fceaf9] px-[18px] text-[17px] font-semibold tracking-[-0.02em]"><CalendarDays className="size-[22px] text-[#a3208d]" /> Yozilish ma&apos;lumotlari</h3><div className="px-[18px] py-[8px]">
              {row(User, "Mijoz", <span className="flex flex-wrap items-center gap-2 font-medium">{draft.name.trim() || "—"}{vip ? <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0d4] px-2.5 py-0.5 text-[13.5px] font-semibold text-[#d97a00]"><Crown className="size-[14px]" />VIP</span> : null}</span>)}
              {row(Scissors, "Xizmat", <span className="font-medium">{draft.parts.length ? nameOf({ ...draft, price }) : "—"}</span>)}
              {row(Users, "Usta", <span className="font-medium">{master?.name ?? "—"}</span>)}
              {row(CalendarDays, "Sana", draft.date ? fullDate(draft.date) : "—")}
              {row(Clock, "Vaqt", `${draft.time} – ${until(draft)} (${longTime(draft.minutes)})`)}
              {row(Tag, "Narx", <b className="text-[19px] font-bold text-[#9c1c86]">{price ? som(price) : "Kelishiladi"}</b>)}
            </div></div>
            {prize ? <button type="button" onClick={() => { const full = draft.parts.reduce((sum, part) => sum + part.price, 0); set({ price: String(Math.round((full * (100 - prize)) / 100_000) * 1000) }); }} className="w-full rounded-[14px] border border-[#f0d9a8] bg-[#fff7e6] px-4 py-3 text-left text-[15px]"><b>{visitsDone + 1}-tashrif: {prize}% sodiqlik chegirmasi.</b> Bosib narxga qo&apos;llang.</button> : null}
            {(() => {
              const bad = clash || closed || off || rest;
              const text = clash ? [`${master?.name} bu vaqtda band`, `${clash.name}, ${clash.time} – ${until(clash)}`] : closed ? ["Salon bu kuni yopiq", "Ish vaqti sozlamalarda ko'rsatilgan"] : off ? ["Usta ish vaqtidan tashqari", `${master.name}: ${master.from} – ${master.to}`] : rest ? ["Bu vaqt tushlikka to'g'ri keladi", `${master.name}: ${master.lunch} – ${clock(mins(master.lunch) + 60)}`] : master ? ["Vaqt mavjud", `${master.name} bu vaqtda bo'sh.`] : ["Usta tanlanmagan", "Usta tanlansa, bandligi tekshiriladi"];
              return <div role="status" data-free={clash ? "band" : "bosh"} className={cn("flex items-center gap-[16px] rounded-[14px] border px-[20px] py-[15px]", bad ? "border-[#f8d9b0] bg-[#fff5e6]" : "border-[#cdeecd] bg-[#eaf9ea]")}>{bad ? <CircleAlert className="size-[30px] shrink-0 text-[#e07b00]" /> : <CircleCheck className="size-[32px] shrink-0 text-[#eaf9ea]" fill="#16a02c" />}<div><b className={cn("text-[16.5px] font-semibold", bad ? "text-[#8a4b00]" : "text-[#0c6b20]")}>{text[0]}</b><p className="text-[15px] text-[#4a4f73]">{text[1]}</p></div></div>;
            })()}
            <div className="rounded-[16px] border border-[#f3dcef] bg-[#fdeefb] p-[18px]"><h3 className="flex items-center gap-[12px] text-[17px] font-semibold tracking-[-0.02em]"><Zap className="size-[21px] text-[#a3208d]" /> Tezkor harakatlar</h3><div className="mt-[12px] space-y-[12px]">
              <button type="button" data-again onClick={() => save(true)} className={cn(softButton, "h-[46px] w-full text-[15.5px] !font-medium")}><Plus className="size-[20px] text-[#a3208d]" /> Saqlab, yana bir yozilish</button>
              <div className="flex gap-2"><button type="button" aria-pressed={series > 0} onClick={() => setSeries(series ? 0 : 3)} className={cn(softButton, "h-[46px] flex-1 text-[15.5px] !font-medium aria-pressed:border-[#a3208d]")}><RefreshCw className="size-[19px] text-[#a3208d]" /> Doimiy mijoz (seriya)</button>{series ? <select aria-label="Necha hafta" value={series} onChange={(event) => setSeries(Number(event.target.value))} className={cn(field, "h-[46px] !w-[128px]")}>{[1, 3, 7, 11].map((one) => <option key={one} value={one}>{one + 1} hafta</option>)}</select> : null}</div>
              <button type="button" aria-pressed={vip} onClick={markVip} className={cn(softButton, "h-[46px] w-full text-[15.5px] !font-medium")}><Star className="size-[20px] text-[#a3208d]" fill={vip ? "#a3208d" : "none"} /> {vip ? "VIP mijoz (olib tashlash)" : "VIP mijoz sifatida belgilash"}</button>
            </div></div>
          </div>
        </div>
        {error ? <p role="alert" className="mt-4 rounded-[12px] bg-[#ffe3e8] px-4 py-3 text-[15px] font-semibold text-[#a8122a]">{error}</p> : null}
        <footer className="mt-[20px] flex justify-end gap-[18px] max-md:sticky max-md:bottom-0 max-md:bg-[#fffaff] max-md:py-3"><button type="button" onClick={close} className={cn(softButton, "h-[54px] px-[32px] text-[16.5px] max-md:flex-1 max-md:px-3")}>Bekor qilish</button><button type="submit" data-save className={cn(mainButton, "h-[54px] px-[30px] text-[16.5px] max-md:flex-1 max-md:px-3")}><CalendarCheck className="size-[21px]" /> Yozilishni saqlash</button></footer>
      </form>
    </Sheet>
  );
}
