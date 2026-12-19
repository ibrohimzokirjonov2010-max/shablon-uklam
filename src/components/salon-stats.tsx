"use client";

import { useState } from "react";
import { BarChart3, CalendarDays, CircleCheck, Clock, Coins, Download, Scissors, Sparkles, TrendingUp, Users, X } from "lucide-react";
import { AreaChart, Donut } from "./charts";
import { Change } from "./food-admin";
import { Choice, Face } from "./food-kit";
import { Box, Columns, Head, Name, Offer, Owner, SHADES, Stat, byCategory, short, softButton, stepsOf } from "./salon-admin";
import { downloadTable } from "@/lib/device";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { WEEK, dateOf, money, nameOf, shift, shortDate, useSalonData, type Visit } from "@/lib/salon";

/** Figures of the salon for a chosen period, all counted from the visits. */
export function SalonStats() {
  const { visits, masters, products, today, sample } = useSalonData();
  const [span, setSpan] = useState("30");
  const days = Number(span);
  const inside = (from: string, to: string) => visits.filter((visit) => visit.date > from && visit.date <= to && visit.state !== "bekor");
  const list = inside(shift(today, -days), today);
  const old = inside(shift(today, -days * 2), shift(today, -days));
  const came = (some: Visit[]) => some.filter((visit) => visit.state === "keldi");
  const missed = (some: Visit[]) => some.filter((visit) => visit.state === "kelmadi").length;
  const mean = (some: Visit[]) => { const paid = came(some).filter((visit) => visit.price); return paid.length ? Math.round(money(paid) / paid.length / 1000) * 1000 : 0; };
  const line = Array.from({ length: days }, (_, index) => { const iso = shift(today, index + 1 - days); return { label: shortDate(iso), value: money(list.filter((visit) => visit.date === iso)) }; });
  const peak = line.reduce((best, one, index) => (one.value >= line[best].value ? index : best), 0);
  const shares = byCategory(list, new Map(products.map((product) => [product.name, product.category.trim()])));
  const hours = Array.from({ length: 13 }, (_, index) => ({ label: `${String(index + 8).padStart(2, "0")}:00`, value: list.filter((visit) => Number(visit.time.slice(0, 2)) === index + 8 && visit.time).length }));
  const best = hours.reduce((top, one, index) => (one.value > hours[top].value ? index : top), 0);
  const weekdays = [1, 2, 3, 4, 5, 6, 0].map((day) => ({ label: WEEK[day].slice(0, 3), value: list.filter((visit) => dateOf(visit.date).getDay() === day).length }));
  const busiest = weekdays.reduce((top, one, index) => (one.value > weekdays[top].value ? index : top), 0);
  const team = masters.map((one) => { const own = list.filter((visit) => visit.master === one.id); return { ...one, count: came(own).length, sum: money(own) }; }).sort((a, b) => b.sum - a.sum);
  const sold = new Map<string, { count: number; sum: number }>();
  for (const visit of came(list)) for (const part of visit.parts) { const row = sold.get(part.name) ?? { count: 0, sum: 0 }; sold.set(part.name, { count: row.count + 1, sum: row.sum + part.price }); }
  const top = [...sold].sort((a, b) => b[1].sum - a[1].sum).slice(0, 6);
  const states: [string, number, string][] = [["Keldi", came(list).length, "#17a338"], ["Kutilmoqda", list.length - came(list).length - missed(list), "#f5a300"], ["Kelmadi", missed(list), "#e31b5f"]];
  const grown = money(old) ? Math.round(((money(list) - money(old)) / money(old)) * 100) : 0;
  const title = "Oldingi davrga nisbatan";
  return (
    <>
      <Head icon={BarChart3} title="Analitika" sub="Daromad, ustalar va xizmatlar bo'yicha aniq raqamlar."><Choice label="Davr" icon={CalendarDays} value={span} set={setSpan} options={[["7", "So'nggi 7 kun"], ["30", "So'nggi 30 kun"], ["60", "So'nggi 60 kun"]]} className="h-[44px] w-[210px]" /><button type="button" disabled={!list.length} onClick={() => downloadTable(`analitika-${today}.csv`, [["Sana", "Vaqt", "Mijoz", "Xizmat", "Usta", "Narx", "Holat"], ...list.map((visit) => [visit.date, visit.time, visit.name, nameOf(visit), masters.find((one) => one.id === visit.master)?.name ?? "", visit.price, visit.state])])} className={cn(softButton, "h-[44px] px-5 text-[15px] disabled:opacity-50")}><Download className="size-[18px]" /> Excel</button><Owner /></Head>
      {!visits.length && !sample ? <Offer /> : null}
      <div className="mt-[14px] grid grid-cols-2 gap-[14px] max-md:gap-[10px] xl:grid-cols-4">
        <Stat icon={Coins} label="Jami tushum" value={som(money(list))} more={<Change now={money(list)} before={money(old)} title={title} />} />
        <Stat icon={CircleCheck} label="Bajarilgan xizmatlar" value={`${came(list).length} ta`} more={<Change now={came(list).length} before={came(old).length} title={title} />} />
        <Stat icon={TrendingUp} label="O'rtacha chek" value={mean(list) ? som(mean(list)) : "—"} more={<Change now={mean(list)} before={mean(list) ? mean(old) : 0} title={title} />} />
        <Stat icon={X} label="Kelmaganlar" value={list.length ? `${Math.round((missed(list) / list.length) * 100)}%` : "—"} more={list.length ? <span className="text-[14px] text-muted">{missed(list)} ta</span> : null} />
      </div>
      <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] gap-[16px] lg:grid-cols-2 xl:grid-cols-[minmax(0,680fr)_minmax(0,330fr)_minmax(0,330fr)]">
        <Box className="lg:col-span-2 xl:col-span-1"><Name icon={BarChart3} text="Daromad dinamikasi" sub={`So'nggi ${days} kun, so'm`} /><div className="mt-[44px]"><AreaChart data={line} ticks={stepsOf(line[peak].value, 4)} format={short} color="#a3208d" width={640} height={216} font={12.5} active={line[peak].value ? peak : undefined} tip={line[peak].value ? { title: line[peak].label, text: som(line[peak].value) } : undefined} labelEvery={days === 7 ? 1 : days === 30 ? 4 : 10} /></div></Box>
        <Box><Name icon={Scissors} text="Kategoriya bo'yicha" /><div className="mt-[14px] text-center"><Donut size={158} thickness={30} slices={shares.total ? shares.rows.map(([label, value], index) => ({ label, value, color: SHADES[index] })) : [{ label: "Bo'sh", value: 1, color: "#f7eaf6" }]}><b className="text-[20px] font-bold text-ink">{short(shares.total)}</b></Donut></div><ul className="mt-[12px] space-y-[7px] text-[14.5px] text-ink">{shares.rows.map(([label, value], index) => <li key={label} className="flex items-center gap-2.5"><span className="size-[11px] rounded-full" style={{ background: SHADES[index] }} /><span className="min-w-0 flex-1 truncate">{label}</span><b className="font-semibold">{Math.round((value / shares.total) * 100)}%</b></li>)}</ul></Box>
        <Box><Name icon={CalendarDays} text="Yozilishlar holati" /><div className="mt-[14px] text-center"><Donut size={158} thickness={30} slices={list.length ? states.map(([label, value, color]) => ({ label, value, color })) : [{ label: "Bo'sh", value: 1, color: "#f7eaf6" }]}><span><b className="block text-[22px] font-bold leading-tight text-ink">{list.length}</b><span className="text-[13.5px] text-ink">yozilish</span></span></Donut></div><ul className="mt-[12px] space-y-[7px] text-[14.5px] text-ink">{states.map(([label, value, color]) => <li key={label} className="flex items-center gap-2.5"><span className="size-[11px] rounded-full" style={{ background: color }} /><span className="flex-1">{label}</span><b className="font-semibold">{value} ta</b></li>)}</ul></Box>
      </div>
      <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] gap-[16px] lg:grid-cols-2 xl:grid-cols-3">
        <Box><Name icon={Users} text="Ustalar" /><ul className="mt-[8px] divide-y divide-[#f9eff8]">{team.map((one) => <li key={one.id} className="flex min-h-[56px] items-center gap-3"><Face name={one.name} size={38} /><span className="flex-1 leading-[1.35]"><b className="block text-[15.5px] font-semibold text-ink">{one.name}</b><span className="text-[14px] text-muted">{one.count} ta xizmat</span></span><b className="text-[15.5px] font-semibold text-ink">{som(one.sum)}</b></li>)}</ul>{!team.length ? <p className="py-10 text-center text-[15px] text-muted">Ustalar Sozlamalarda qo&apos;shiladi.</p> : null}</Box>
        <Box><Name icon={Scissors} text="Eng ko'p daromadli xizmatlar" /><ul className="mt-[8px] divide-y divide-[#f9eff8]">{top.map(([name, row], index) => <li key={name} className="flex min-h-[46px] items-center gap-3 text-[15px] text-ink"><b className="grid size-[26px] shrink-0 place-items-center rounded-full bg-[#fbe1f6] text-[13.5px] text-[#9c1c86]">{index + 1}</b><span className="min-w-0 flex-1 truncate">{name}</span><span className="text-muted">{row.count} ta</span><b className="w-[126px] whitespace-nowrap text-right font-semibold">{som(row.sum)}</b></li>)}</ul>{!top.length ? <p className="py-10 text-center text-[15px] text-muted">Hali bajarilgan xizmat yo&apos;q.</p> : null}</Box>
        <Box className="lg:col-span-2 xl:col-span-1"><Name icon={Clock} text="Band soatlar" /><div className="mt-[10px]"><Columns data={hours} active={best} height={170} width={460} every={2} format={(value) => String(Math.round(value * 10) / 10)} /></div><Name icon={CalendarDays} text="Hafta kunlari" /><div className="mt-[8px]"><Columns data={weekdays} active={busiest} height={130} width={460} format={(value) => String(Math.round(value * 10) / 10)} /></div></Box>
      </div>
      {list.length ? <div className="mt-[16px] flex items-center gap-4 rounded-[14px] border border-[#f5dff1] bg-[#fdeaf9] px-[20px] py-[15px] text-[15.5px] text-ink"><Sparkles className="size-[24px] shrink-0 text-[#a3208d]" /><span><b>Asosiy xulosa. </b>{grown ? `Daromad oldingi davrga nisbatan ${Math.abs(grown)}% ${grown > 0 ? "oshgan" : "kamaygan"}. ` : ""}{hours[best].value ? `Eng band soat ${hours[best].label}. ` : ""}{top[0] ? `Eng ko'p daromad: ${top[0][0]}.` : ""}</span></div> : null}
    </>
  );
}
