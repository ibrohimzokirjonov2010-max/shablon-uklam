"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BarChart3, Bell, Bot, Cake, CalendarDays, Check, Copy, Crown, Gift, Megaphone, MessageCircle, MessageSquare, Percent, RefreshCw, Send, Tag, Target, Trash2, UserPlus, Users, Zap, type LucideIcon } from "lucide-react";
import { AreaChart, Donut } from "./charts";
import { Change } from "./food-admin";
import { Choice, Face, Toggle, digits, useMenu } from "./food-kit";
import { Box, Head, More, Name, Offer, Owner, SHADES, Stat, field, mainButton, softButton, stepsOf } from "./salon-admin";
import { Label, Sheet, SheetHead } from "./salon-visit";
import { useApp } from "@/lib/data/store";
import { addressOf, useSite } from "@/lib/own";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { SOURCES, dayName, messageLink, nameOf, priceNow, shift, shortDate, useClients, useSalonData, type Channel, type Visit } from "@/lib/salon";
import type { Product } from "@/lib/data/types";

const TABS = [["umumiy", "Umumiy ko'rsatkichlar", BarChart3], ["aksiyalar", "Aksiyalar", Tag], ["xabarlar", "Xabarlar (SMS/Telegram)", MessageCircle], ["sodiqlik", "Sodiqlik dasturi", Gift], ["reklama", "Reklama", Megaphone], ["auditoriya", "Auditoriya", Users]] as const;
const offOf = (product: Product) => (product.salePrice && product.price > product.salePrice ? Math.round((1 - product.salePrice / product.price) * 100) : 0);

function OfferDialog({ services, close }: { services: Product[]; close: () => void }) {
  const { toast } = useApp();
  const menu = useMenu();
  const priced = services.filter((one) => one.price);
  const [id, setId] = useState(priced.find((one) => !offOf(one))?.id ?? priced[0]?.id ?? "");
  const [percent, setPercent] = useState(15);
  const one = priced.find((item) => item.id === id);
  const price = one && percent ? Math.round((one.price * (100 - percent)) / 100_000) * 1000 : 0;
  return (
    <Sheet label="Aksiya yaratish" close={close} className="p-[24px] max-md:p-[16px] md:max-w-[620px]">
      <form onSubmit={(event) => { event.preventDefault(); if (!one || !price || price >= one.price) return; menu.save({ ...one, salePrice: price }); toast("success", `${one.name}: -${percent}% aksiya boshlandi`); close(); }}>
        <SheetHead icon={Tag} title="Aksiya yaratish" sub="Xizmat saytda eski va yangi narxi bilan chiqadi." close={close} />
        {one ? (
          <>
            <div className="mt-[20px] grid gap-[18px] sm:grid-cols-[1.5fr_1fr]"><Label text="Xizmat"><Choice label="Xizmat" value={id} set={setId} options={priced.map((item) => [item.id, `${item.name} — ${som(item.price)}`] as const)} className="h-[50px]" /></Label><Label text="Chegirma"><span className={cn(field, "flex h-[50px] items-center gap-2")}><input name="foiz" aria-label="Chegirma foizi" inputMode="numeric" value={percent || ""} onChange={(event) => setPercent(Math.min(90, digits(event.target.value)))} className="w-full min-w-0 bg-transparent outline-none" />%</span></Label></div>
            <div className="mt-[18px] flex items-center justify-between rounded-[13px] bg-[#fde6f7] px-[20px] py-[15px]"><span className="text-[15.5px]">Aksiya narxi</span><span><s className="mr-3 text-[15px] text-muted">{som(one.price)}</s><b className="text-[21px] font-bold text-[#9c1c86]">{som(price)}</b></span></div>
            <p className="mt-3 text-[14.5px] text-muted">Aksiya o&apos;zingiz to&apos;xtatguningizcha davom etadi.</p>
          </>
        ) : <p className="py-10 text-center text-[15.5px] text-muted">Avval narxi bor xizmat qo&apos;shing.</p>}
        <footer className="mt-[20px] flex justify-end gap-[14px]"><button type="button" onClick={close} className={cn(softButton, "h-[50px] px-[26px] text-[16px]")}>Bekor qilish</button><button type="submit" data-save disabled={!one || !price} className={cn(mainButton, "h-[50px] px-[26px] text-[16px]")}><Check className="size-5" /> Boshlash</button></footer>
      </form>
    </Sheet>
  );
}

/** Marketing of the salon: discounts, ready messages and who comes from where. */
export function SalonMarketing() {
  const { toast, slug } = useApp();
  const data = useSalonData();
  const { visits, services, salon, write, today, sample, save } = data;
  const menu = useMenu();
  const { rows: clients } = useClients(visits, today);
  const site = useSite();
  const path = usePathname();
  const router = useRouter();
  const query = useSearchParams();
  const wanted = query.get("bolim");
  const tab = TABS.find(([key]) => key === wanted)?.[0] ?? "umumiy";
  const go = (key: string) => router.replace(key === "umumiy" ? path : `${path}?bolim=${key}`, { scroll: false });
  const [span, setSpan] = useState("30");
  const [made, setMade] = useState(false);
  const days = Number(span);
  const since = shift(today, -days);
  const real = visits.filter((visit) => visit.state !== "bekor" && visit.made);
  const within = real.filter((visit) => visit.made.slice(0, 10) > since);
  const earlier = real.filter((visit) => visit.made.slice(0, 10) <= since && visit.made.slice(0, 10) > shift(today, -days * 2));
  const online = (list: Visit[]) => list.filter((visit) => visit.source !== "Telefon" && visit.source !== "Tanish orqali").length;
  const firsts = (from: string, to: string) => clients.filter((one) => { const first = one.list.map((visit) => visit.made.slice(0, 10)).filter(Boolean).sort()[0] ?? one.added.slice(0, 10); return first > from && first <= to; }).length;
  const line = Array.from({ length: days }, (_, index) => { const iso = shift(today, index + 1 - days); return { label: shortDate(iso), value: real.filter((visit) => visit.made.slice(0, 10) === iso).length }; });
  const peak = line.reduce((best, one, index) => (one.value >= line[best].value ? index : best), 0);
  const sources = SOURCES.map((source) => [source, within.filter((visit) => visit.source === source).length] as const).filter(([, count]) => count).sort((a, b) => b[1] - a[1]);
  const offers = services.filter((one) => offOf(one) > 0);
  const count = (level: string) => clients.filter((one) => one.segment === level).length;
  const start = made || query.get("yangi") === "1";

  type Letter = { key: string; name: string; phone: string; why: string; text: string; channel: Channel; done?: () => void };
  const first = (name: string) => name.split(/\s+/)[0];
  const remind: Letter[] = visits.filter((visit) => visit.state === "kutilmoqda" && !visit.fresh && visit.date === shift(today, 1) && visit.remind.length && !visit.reminded).sort((a, b) => a.time.localeCompare(b.time)).map((visit) => ({ key: visit.id, name: visit.name, phone: visit.phone, why: `Ertaga ${visit.time}, ${nameOf(visit)}`, channel: visit.remind[0], text: `Assalomu alaykum, ${first(visit.name)}! Ertaga soat ${visit.time} da «${site.name}» salonida sizni kutamiz: ${nameOf(visit)}. Kela olmasangiz, oldindan xabar bering.`, done: () => { save({ ...visit, reminded: true }); } }));
  const birthdays: Letter[] = clients.filter((one) => one.birthday && [0, 1, 2, 3].some((gap) => shift(today, gap).slice(5) === one.birthday.slice(5))).map((one) => ({ key: `t${one.phone}`, name: one.name, phone: one.phone, why: `Tug'ilgan kuni: ${shortDate(`${today.slice(0, 4)}${one.birthday.slice(4)}`)}`, channel: "telegram", text: `Assalomu alaykum, ${first(one.name)}! «${site.name}» jamoasi sizni tug'ilgan kuningiz bilan chin dildan tabriklaydi!` }));
  const back: Letter[] = clients.filter((one) => one.last && !one.next && one.last.date <= shift(today, -30) && one.last.date > shift(today, -120)).slice(0, 20).map((one) => ({ key: `q${one.phone}`, name: one.name, phone: one.phone, why: `Oxirgi tashrif: ${dayName(one.last!.date, today)}, ${nameOf(one.last!)}`, channel: "telegram", text: `Assalomu alaykum, ${first(one.name)}! Sizni yana «${site.name}» salonida ko'rishdan xursand bo'lamiz. Qulay vaqtingizni yozing, joy ajratamiz.` }));
  const auto: [keyof typeof salon.auto, LucideIcon, string, string, Letter[]][] = [["remind", Bell, "Yozilish eslatmasi", "Yozilishdan 1 kun oldin tayyor xabar", remind], ["birthday", Cake, "Tug'ilgan kun tabrigi", "Mijozning tug'ilgan kuni yaqinlashganda", birthdays], ["back", RefreshCw, "Qayta tashrif taklifi", "Oxirgi tashrifdan 30 kun o'tganda", back]];
  const waiting = auto.reduce((sum, [key, , , , list]) => sum + (salon.auto[key] ? list.length : 0), 0);
  const bonuses: [LucideIcon, string][] = [[Check, salon.loyal.every ? `Har ${salon.loyal.every}-tashrifda ${salon.loyal.percent}% chegirma` : "Tashrif uchun chegirma: o'chiq"], [Check, `Doimiy mijozlar: ${count("Doimiy")} ta`], [Check, `VIP mijozlar: ${count("VIP")} ta`], [Check, "Tug'ilgan kun eslatmasi"]];
  const link = `https://${addressOf(slug)}`;
  const post = [`✨ ${site.name}`, site.about, ...offers.slice(0, 4).map((one) => `💖 ${one.name}: ${som(one.price)} o'rniga ${som(priceNow(one))}`), ...(offers.length ? [] : services.filter((one) => one.active && one.price).slice(0, 4).map((one) => `💖 ${one.name}: ${som(priceNow(one))} dan`)), site.address ? `📍 ${site.address}` : "", site.phone ? `📞 ${site.phone}` : "", `Yozilish: ${link}`].filter(Boolean).join("\n");
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); toast("success", "Nusxa olindi"); } catch { toast("error", "Nusxa olinmadi, matnni belgilab oling"); } };
  const rowsOf = (list: Letter[]) => <ul className="divide-y divide-[#f9eff8]">{list.map((one) => <li key={one.key} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-[11px]"><Face name={one.name} size={40} /><span className="min-w-[200px] flex-1 leading-[1.4]"><b className="block text-[15.5px] font-semibold text-ink">{one.name}</b><span className="text-[14px] text-muted">{one.why}</span></span><span className="flex gap-2">{([["telegram", Send, "Telegram"], ["sms", MessageSquare, "SMS"]] as const).map(([channel, Icon, label]) => <a key={channel} href={messageLink(channel, one.phone, one.text)} target={channel === "telegram" ? "_blank" : undefined} rel="noopener" onClick={one.done} className={cn(one.channel === channel ? mainButton : softButton, "h-[40px] px-4 text-[14.5px]")}><Icon className="size-[17px]" /> {label}</a>)}<button type="button" aria-label="Matn nusxasi" onClick={() => void copy(one.text)} className={cn(softButton, "h-[40px] w-[42px]")}><Copy className="size-[17px]" /></button></span></li>)}</ul>;
  const offerRows = (list: Product[]) => list.map((one) => <div key={one.id} className="flex items-center gap-[14px]"><img src={one.image} alt="" className="h-[60px] w-[72px] shrink-0 rounded-[10px] bg-[#fbeef9] object-cover" /><span className="min-w-0 flex-1 leading-[1.5]"><span className="flex items-center gap-3"><b className="truncate text-[15.5px] font-semibold tracking-[-0.02em] text-ink">{one.name} -{offOf(one)}%</b><span className="rounded-full bg-[#e0f7e3] px-2.5 py-0.5 text-[13px] font-medium text-[#0f7a28]">{one.active ? "Faol" : "Yashirin"}</span></span><span className="flex gap-4 text-[14px] text-[#4a4f73]"><span><s>{som(one.price)}</s> → {som(priceNow(one))}</span><span className="flex items-center gap-1.5"><Users className="size-4" />{within.filter((visit) => visit.parts.some((part) => part.name === one.name)).length} ta</span></span></span><button type="button" aria-label={`${one.name}: aksiyani to'xtatish`} onClick={() => { menu.save({ ...one, salePrice: undefined }); toast("success", "Aksiya to'xtatildi, eski narx qaytdi"); }} className="grid size-[38px] place-items-center rounded-full text-[#b3142a] hover:bg-[#ffeaf1]"><Trash2 className="size-[18px]" /></button></div>);
  const quick: [string, LucideIcon, () => void][] = [["Aksiya yaratish", Tag, () => setMade(true)], ["Xabar yuborish", Send, () => go("xabarlar")], ["Sodiqlik dasturi", Gift, () => go("sodiqlik")], ["Reklama matni", Megaphone, () => go("reklama")]];
  const autoBox = <Box><Name icon={Bot} text="Tayyor xabarlar" right={<button type="button" onClick={() => go("xabarlar")} className="pt-[3px] text-[14.5px] font-medium text-[#a3208d]">{waiting ? `${waiting} ta kutmoqda →` : "Ochish →"}</button>} /><div className="mt-[10px] space-y-[9px]">{auto.map(([key, Icon, title, text]) => <div key={key} className="flex min-h-[48px] items-center gap-[16px]"><span className="grid size-[44px] shrink-0 place-items-center rounded-[11px] bg-[#fdeafa] text-[#a3208d]"><Icon className="size-[23px]" strokeWidth={1.8} /></span><span className="min-w-0 flex-1 leading-[1.35]"><b className="block text-[15px] font-semibold tracking-[-0.02em] text-ink">{title}</b><span className="text-[13.5px] text-[#4a4f73]">{text}</span></span><Toggle on={salon.auto[key]} set={(on) => write({ auto: { ...salon.auto, [key]: on } })} title="" name={title} /></div>)}</div></Box>;

  return (
    <>
      <Head icon={Send} title="Marketing" sub="Mijozlarni jalb qiling, sodiqligini oshiring va salon daromadini ko'paytiring."><Choice label="Davr" icon={CalendarDays} value={span} set={setSpan} options={[["7", "So'nggi 7 kun"], ["30", "So'nggi 30 kun"], ["60", "So'nggi 60 kun"]]} className="h-[44px] w-[218px]" /><Owner /></Head>
      {!visits.length && !sample ? <Offer /> : null}
      <div className="mt-[14px] grid grid-cols-2 gap-[14px] max-md:gap-[10px] xl:grid-cols-4">
        <Stat icon={Tag} label="Faol aksiyalar" value={`${offers.length} ta`} />
        <Stat icon={Megaphone} label="Saytdan va tarmoqdan" value={`${online(within)} ta`} more={<Change now={online(within)} before={online(earlier)} title="Oldingi davrga nisbatan" />} />
        <Stat icon={UserPlus} label="Yangi mijozlar" value={`${firsts(since, today)} ta`} more={<Change now={firsts(since, today)} before={firsts(shift(today, -days * 2), since)} title="Oldingi davrga nisbatan" />} />
        <Stat icon={CalendarDays} label="Jami yozilishlar" value={`${within.length} ta`} more={<Change now={within.length} before={earlier.length} title="Oldingi davrga nisbatan" />} />
      </div>
      <div className="mt-[18px] grid grid-cols-[minmax(0,1fr)] gap-[18px] xl:grid-cols-[minmax(0,697fr)_minmax(0,666fr)]">
        <section className="relative h-[202px] overflow-hidden rounded-[16px] bg-[linear-gradient(100deg,#7c1166,#a3308d_55%,#d06cb9)] max-md:hidden"><img src="/design/salon/mask.webp" alt="" className="absolute inset-y-0 right-0 h-full w-[42%] object-cover object-top [mask-image:linear-gradient(to_right,transparent,#000_34%)]" /><div className="relative px-[33px] py-[15px] text-white max-md:px-[18px]"><h2 className="text-[27px] font-bold leading-[1.22] tracking-[-0.035em] max-md:text-[22px]">Marketing bilan<br />ko&apos;proq mijoz jalb qiling!</h2><ul className="mt-[9px] space-y-[1px] text-[16.5px] tracking-[-0.02em] max-md:text-[14.5px]">{["Aksiyalar va chegirmalar", "Tayyor xabarlar (eslatma, tabrik)", "Mijozlar sodiqligi dasturi", "Natijani tahlil qilish"].map((text) => <li key={text} className="flex items-center gap-[13px]"><Check className="size-[18px]" strokeWidth={2.6} />{text}</li>)}</ul></div></section>
        <Box className="p-[16px]"><Name icon={Zap} text="Tezkor amallar" /><div className="mt-[16px] grid grid-cols-4 gap-[15px] max-md:gap-[8px]">{quick.map(([text, Icon, act], index) => <button key={text} type="button" data-quick={index} onClick={act} className={cn("flex h-[110px] flex-col items-center justify-center gap-[12px] rounded-[14px] px-1 text-center text-[15.5px] font-medium leading-[1.2] tracking-[-0.02em]", index ? "border border-[#f7e6f5] bg-white text-ink shadow-[0_2px_10px_rgba(150,60,140,.05)] hover:bg-[#fdf3fc]" : "bg-[linear-gradient(160deg,#c451b2,#a3208d)] text-white")}><Icon className={cn("size-[31px]", index > 0 && "text-[#a3208d]")} strokeWidth={1.7} />{text}</button>)}</div></Box>
      </div>
      <div className="side-scroll mt-[22px] flex gap-[16px] overflow-x-auto pb-1 max-md:gap-[10px]">{TABS.map(([key, label, Icon]) => <button key={key} type="button" data-tab={label} aria-pressed={tab === key} onClick={() => go(key)} className={cn("flex h-[45px] shrink-0 items-center gap-[14px] rounded-[12px] px-[22px] text-[15px] font-medium tracking-[-0.02em]", tab === key ? "bg-[linear-gradient(90deg,#8c1478,#c8249f)] text-white" : "border border-[#f7eaf6] bg-white text-ink")}><Icon className="size-[20px]" strokeWidth={1.9} />{label}</button>)}</div>

      {tab === "umumiy" ? (
        <>
          <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] gap-[16px] lg:grid-cols-2 xl:grid-cols-[minmax(0,590fr)_minmax(0,384fr)_minmax(0,373fr)]">
            <Box className="lg:col-span-2 xl:col-span-1"><Name icon={BarChart3} text="Yozilishlar dinamikasi" /><div className="mt-[20px]"><AreaChart data={line} ticks={stepsOf(line[peak].value, 4)} color="#a3208d" width={550} height={176} font={12} active={line[peak].value ? peak : undefined} tip={line[peak].value ? { title: line[peak].label, text: `Yozilish: ${line[peak].value} ta` } : undefined} labelEvery={days === 7 ? 1 : days === 30 ? 4 : 10} /></div></Box>
            <Box><Name icon={Target} text="Murojaat manbalari" />{sources.length ? <div className="mt-[16px] flex items-center gap-[24px] max-sm:flex-wrap"><Donut size={150} thickness={29} slices={sources.map(([label, value], index) => ({ label, value, color: SHADES[index] }))}><span><b className="block text-[21px] font-bold leading-tight text-ink">{within.length}</b><span className="text-[13.5px] text-ink">yozilish</span></span></Donut><ul className="min-w-0 flex-1 space-y-[15px] text-[14.5px] text-ink">{sources.map(([label, value], index) => <li key={label} className="flex items-center gap-[10px]"><span className="size-[11px] shrink-0 rounded-full" style={{ background: SHADES[index] }} /><span className="flex-1 whitespace-nowrap">{label}</span><b className="font-semibold">{Math.round((value / within.length) * 100)}%</b></li>)}</ul></div> : <p className="py-14 text-center text-[15px] text-muted">Yozilishda «Qayerdan keldi»ni belgilasangiz, shu yerda ko&apos;rinadi.</p>}</Box>
            <Box><Name icon={Users} text="Auditoriya (mijozlar bazasi)" /><ul className="mt-[6px] divide-y divide-[#f9eff8] text-[15.5px] text-ink">{([[Users, "Jami mijozlar", clients.length, "bg-[#fbe1f6] text-[#7a1268]"], [RefreshCw, "Doimiy mijozlar", count("Doimiy"), "bg-[#f3e8fb] text-ink"], [Crown, "VIP mijozlar", count("VIP"), "bg-[#fff0d4] text-[#b96200]"], [UserPlus, `Yangi mijozlar (${days} kun)`, firsts(since, today), "bg-[#e0f7e3] text-[#0f7a28]"]] as const).map(([Icon, text, value, color]) => <li key={text} className="flex min-h-[42px] items-center gap-[15px]"><Icon className="size-[21px] text-[#a3208d]" strokeWidth={1.8} /><span className="flex-1">{text}</span><b className={cn("min-w-[46px] rounded-full px-3 py-0.5 text-center font-semibold", color)}>{value}</b></li>)}</ul></Box>
          </div>
          <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] gap-[16px] lg:grid-cols-2 xl:grid-cols-[minmax(0,472fr)_minmax(0,424fr)_minmax(0,452fr)]">
            <Box><Name icon={Tag} text="Faol aksiyalar" right={<button type="button" onClick={() => go("aksiyalar")} className="pt-[3px] text-[14.5px] font-medium text-[#a3208d]">Barchasini ko&apos;rish →</button>} /><div className="mt-[12px] space-y-[14px]">{offerRows(offers.slice(0, 2))}</div>{!offers.length ? <div className="py-8 text-center text-[15px] text-muted">Hozir aksiya yo&apos;q.<button type="button" onClick={() => setMade(true)} className="mx-auto mt-3 block font-semibold text-[#9c1c86]">+ Aksiya yaratish</button></div> : null}</Box>
            {autoBox}
            <Box className="lg:col-span-2 xl:col-span-1"><Name icon={Crown} text="Sodiqlik dasturi" right={<button type="button" onClick={() => go("sodiqlik")} className="pt-[3px] text-[14.5px] font-medium text-[#a3208d]">Batafsil →</button>} /><div className="mt-[10px] flex gap-[18px]"><div className="flex w-[176px] shrink-0 flex-col items-center justify-center rounded-[13px] bg-[#fbe6f7] px-3 py-[14px] text-center"><span aria-hidden className="grid h-[62px] w-[92px] -rotate-6 place-items-center rounded-[10px] bg-[linear-gradient(135deg,#b04bc4,#7a1290)] shadow-lg"><Crown className="size-[26px] text-[#ffc93d]" fill="#ffc93d" /></span><b className="mt-[14px] text-[15.5px] font-semibold leading-[1.35] text-ink">Sodiq mijozlar uchun maxsus imtiyozlar</b></div><ul className="space-y-[13px] self-center text-[15px] text-ink">{bonuses.map(([Icon, text]) => <li key={text} className="flex gap-[12px]"><Icon className="mt-[2px] size-[18px] shrink-0 text-[#a3208d]" strokeWidth={2.4} />{text}</li>)}</ul></div></Box>
          </div>
        </>
      ) : null}
      {tab === "aksiyalar" ? <Box className="mt-[16px]"><Name icon={Tag} text={`Faol aksiyalar (${offers.length})`} sub={`Yonidagi son: so'nggi ${days} kunda shu xizmatga yozilganlar`} right={<button type="button" onClick={() => setMade(true)} className={cn(mainButton, "h-[42px] px-5 text-[15px]")}><Percent className="size-[18px]" /> Aksiya yaratish</button>} /><div className="mt-[16px] grid gap-x-10 gap-y-5 lg:grid-cols-2">{offerRows(offers)}</div>{!offers.length ? <p className="py-12 text-center text-[15.5px] text-muted">Hozir aksiya yo&apos;q. Xizmatga chegirma qo&apos;ysangiz, saytda darhol ko&apos;rinadi.</p> : null}</Box> : null}
      {tab === "xabarlar" ? <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] items-start gap-[16px] xl:grid-cols-[minmax(0,1fr)_430px]"><div className="space-y-[16px]">{auto.filter(([key]) => salon.auto[key]).map(([key, Icon, title, , list]) => <Box key={key}><Name icon={Icon} text={`${title} (${list.length})`} />{list.length ? <div className="mt-2">{rowsOf(list)}</div> : <p className="py-7 text-center text-[15px] text-muted">Hozir yuboriladigan xabar yo&apos;q.</p>}</Box>)}{!auto.some(([key]) => salon.auto[key]) ? <Box><p className="py-10 text-center text-[15.5px] text-muted">O&apos;ng tomondan kerakli xabar turini yoqing.</p></Box> : null}</div><div className="space-y-[16px]">{autoBox}<p className="rounded-[13px] bg-[#fdeefb] px-4 py-3 text-[14.5px] leading-[1.5] text-ink">Tugmani bossangiz Telegram yoki SMS tayyor matn bilan ochiladi, «yuborish»ni o&apos;zingiz bosasiz. Xabarlar o&apos;z-o&apos;zidan ketmaydi.</p></div></div> : null}
      {tab === "sodiqlik" ? (
        <div className="mt-[16px] grid gap-[16px] xl:grid-cols-2">
          <Box><Name icon={Gift} text="Tashrif uchun chegirma" sub="Yozilish oynasi kerakli tashrifni o'zi eslatadi va narxni hisoblaydi" right={<Toggle on={salon.loyal.every > 0} set={(on) => write({ loyal: { ...salon.loyal, every: on ? 5 : 0 } })} title="" name="Tashrif uchun chegirma" />} />{salon.loyal.every ? <div className="mt-[18px] grid gap-[18px] sm:grid-cols-2"><Label text="Har nechanchi tashrif"><Choice label="Har nechanchi tashrif" value={String(salon.loyal.every)} set={(every) => write({ loyal: { ...salon.loyal, every: Number(every) } })} options={[3, 5, 7, 10].map((one) => [String(one), `${one}-tashrif`] as const)} className="h-[48px]" /></Label><Label text="Chegirma"><Choice label="Chegirma" value={String(salon.loyal.percent)} set={(percent) => write({ loyal: { ...salon.loyal, percent: Number(percent) } })} options={[5, 10, 15, 20, 30, 50].map((one) => [String(one), `${one}%`] as const)} className="h-[48px]" /></Label></div> : null}</Box>
          <Box><Name icon={Crown} text="Eng sodiq mijozlar" right={<More href="/kabinet/mijozlar">Mijozlar</More>} /><ul className="mt-2 divide-y divide-[#f9eff8]">{[...clients].filter((one) => one.came.length > 1).sort((a, b) => b.came.length - a.came.length).slice(0, 6).map((one) => <li key={one.phone} className="flex min-h-[52px] items-center gap-3 text-[15.5px] text-ink"><Face name={one.name} size={36} /><b className="flex-1 font-semibold">{one.name}</b><span className="text-muted">{one.came.length} tashrif</span><b className="w-[130px] text-right font-semibold">{som(one.spent)}</b></li>)}</ul>{!clients.some((one) => one.came.length > 1) ? <p className="py-10 text-center text-[15px] text-muted">Ikkinchi marta kelgan mijozlar shu yerda chiqadi.</p> : null}</Box>
        </div>
      ) : null}
      {tab === "reklama" ? <Box className="mt-[16px]"><Name icon={Megaphone} text="Instagram va Telegram uchun tayyor post" sub="Nom, narx va aksiyalar saytingizdan olinadi" /><pre className="mt-[14px] whitespace-pre-wrap rounded-[13px] bg-[#fdf3fc] p-[18px] font-[inherit] text-[15.5px] leading-[1.6] text-ink">{post}</pre><div className="mt-[14px] flex flex-wrap gap-3"><button type="button" onClick={() => void copy(post)} className={cn(mainButton, "h-[46px] px-6 text-[15.5px]")}><Copy className="size-[18px]" /> Matnni nusxalash</button><button type="button" onClick={() => void copy(link)} className={cn(softButton, "h-[46px] px-6 text-[15.5px]")}>Sayt havolasini nusxalash</button></div></Box> : null}
      {tab === "auditoriya" ? <Box className="mt-[16px]"><Name icon={Users} text="Kim qanchalik tez-tez keladi" right={<More href="/kabinet/mijozlar">Mijozlar bazasi</More>} /><ul className="mt-4 space-y-4 text-[15.5px] text-ink">{["VIP", "Doimiy", "Yangi", "Oddiy", "Faolsiz"].map((level, index) => <li key={level} className="grid grid-cols-[90px_1fr_110px] items-center gap-4"><span>{level}</span><span className="h-[12px] overflow-hidden rounded-full bg-[#fbeef9]"><span className="block h-full rounded-full" style={{ width: `${clients.length ? (count(level) / clients.length) * 100 : 0}%`, background: SHADES[index] }} /></span><b className="text-right font-semibold">{count(level)} ta</b></li>)}</ul><p className="mt-5 text-[14.5px] text-muted">Faolsiz: 60 kundan beri kelmagan. Ularga «Qayta tashrif taklifi» xabarini yuboring: <Link href={`${path}?bolim=xabarlar`} className="font-semibold text-[#9c1c86]">Xabarlar</Link></p></Box> : null}
      {start ? <OfferDialog services={services} close={() => { setMade(false); if (query.get("yangi")) router.replace(path); }} /> : null}
    </>
  );
}
