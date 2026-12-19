"use client";

import { useState } from "react";
import { ArrowLeft, ArrowDown, ArrowLeftRight, ArrowUp, BarChart3, CalendarDays, ChevronDown, ChevronRight, Coins, CreditCard, House, Megaphone, Package, Sigma, Truck, Users, Download, FileText, Percent, Plus, ReceiptText, ShoppingBasket, Target, Trash2, TrendingUp, Wallet, X, type LucideIcon } from "lucide-react";
import { AreaChart, Donut } from "./charts";
import { Change, Card, FoodHead, Title, ToneIcon, foodStatus, paid, useAccent } from "./food-admin";
import { Field, Page, Tabs, Tiles, box, digits, plainButton, redButton, spaced } from "./food-kit";
import { PayMark } from "./food-settings";
import { short } from "./food-stats";
import { useApp } from "@/lib/data/store";
import { useShopId } from "@/lib/sample-mode";
import { PAY, PAYS } from "@/lib/checkout";
import { COSTS, downloadTable, moneyStore, type Cost, type CostKind, type Money } from "@/lib/device";
import { timeOf } from "@/lib/own";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, PaymentMethod } from "@/lib/data/types";

const TABS = [["Umumiy ko'rinish", BarChart3], ["Daromadlar", TrendingUp], ["Xarajatlar", ReceiptText], ["Kassa", Wallet]] as const;
type Tab = (typeof TABS)[number][0];
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
const two = (value: number) => String(value).padStart(2, "0");
/** "2026-12-18" of the local day, the way a date input writes it. */
export const isoDay = (date: Date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
const human = (iso: string) => { const [, month, day] = iso.split("-").map(Number); return `${day}-${MONTHS[month - 1]}`; };
const label = (kind: CostKind) => COSTS.find(([id]) => id === kind)?.[1] ?? "Boshqa";
const BARS = ["#f2170b", "#ff8a1f", "#f6c417", "#a35cf6", "#7d83a6"];
const MARKS: Record<CostKind, LucideIcon> = { xomashyo: ShoppingBasket, ishhaqi: Users, ijara: House, reklama: Megaphone, yetkazish: Truck, boshqa: Package };
const none: Money = { costs: [], start: {} };

/** Even steps that cover both a loss and the highest income. */
function scale(low: number, high: number) {
  const rough = Math.max(1000, (high * 1.12 - Math.min(0, low)) / 5);
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((one) => one * power).find((one) => one >= rough) ?? rough;
  const from = Math.floor(Math.min(0, low) / step);
  const to = Math.max(from + 4, Math.ceil((high * 1.12) / step));
  return Array.from({ length: to - from + 1 }, (_, index) => (from + index) * step);
}

function CostForm({ onClose, onSave }: { onClose: () => void; onSave: (cost: Omit<Cost, "id">) => void }) {
  const [draft, setDraft] = useState(() => ({ date: isoDay(new Date()), kind: "xomashyo" as CostKind, sum: 0, note: "", from: "naqd" as PaymentMethod }));
  const [error, setError] = useState("");
  const patch = (next: Partial<typeof draft>) => { setDraft({ ...draft, ...next }); setError(""); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.sum) { setError("Summani yozing"); return; }
    if (!draft.date) { setError("Sanani tanlang"); return; }
    onSave({ ...draft, note: draft.note.trim() });
  };
  return (
    <div className="fixed inset-0 z-50 grid items-center overflow-y-auto bg-[#1a0d0a]/60 p-3" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={(event) => { if (event.key === "Escape") onClose(); }}>
      <form role="dialog" aria-modal="true" aria-label="Xarajat qo'shish" noValidate onSubmit={submit} className="mx-auto w-full max-w-[520px] space-y-4 rounded-[22px] bg-white p-5 sm:p-6">
        <div className="flex items-center"><h2 className="flex-1 text-[22px] font-extrabold tracking-[-0.03em] text-ink">Xarajat qo&apos;shish</h2><button type="button" aria-label="Yopish" onClick={onClose} className="grid size-10 place-items-center rounded-full bg-slate-100"><X className="size-5" /></button></div>
        <Field label="Summa" must><span className={cn(box, "flex h-[50px] items-center gap-2")}><input autoFocus name="xarajat-summa" inputMode="numeric" placeholder="0" value={spaced(draft.sum)} onChange={(event) => patch({ sum: digits(event.target.value) })} className="w-full min-w-0 bg-transparent text-[18px] font-bold outline-none" /><span className="text-muted">so&apos;m</span></span></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Turi"><select name="xarajat-turi" value={draft.kind} onChange={(event) => patch({ kind: event.target.value as CostKind })} className={cn(box, "h-[46px]")}>{COSTS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></Field>
          <Field label="Sana"><input type="date" name="xarajat-sana" value={draft.date} onChange={(event) => patch({ date: event.target.value })} className={cn(box, "h-[46px]")} /></Field>
        </div>
        <Field label="Qayerdan to'landi"><select name="xarajat-kassa" value={draft.from} onChange={(event) => patch({ from: event.target.value as PaymentMethod })} className={cn(box, "h-[46px]")}>{PAYS.map((id) => <option key={id} value={id}>{PAY[id]}</option>)}</select></Field>
        <Field label="Izoh" hint="(ixtiyoriy)"><input name="xarajat-izoh" maxLength={120} placeholder="Masalan: go'sht, 20 kg" value={draft.note} onChange={(event) => patch({ note: event.target.value })} className={cn(box, "h-[46px]")} /></Field>
        {error ? <p role="alert" className="rounded-[12px] bg-[#ffe1dc] px-4 py-2.5 text-[14.5px] font-semibold text-[#a81d0b]">{error}</p> : null}
        <button type="submit" className={cn(redButton, "h-[52px] w-full text-[16px]")}><Plus className="size-5" /> Qo&apos;shish</button>
      </form>
    </div>
  );
}

/** Income comes from the orders, spendings from what the owner writes down here. */
export function FoodMoney() {
  const { orders, newId, toast } = useApp();
  const activeSiteId = useShopId();
  const accent = useAccent();
  const all = moneyStore.use();
  const money = { ...none, ...all[activeSiteId] };
  const [tab, setTab] = useState<Tab>("Umumiy ko'rinish");
  const [days, setDays] = useState(30);
  const [parts, setParts] = useState(false);
  const [form, setForm] = useState(false);
  const [ask, setAsk] = useState("");
  const write = (next: Partial<Money>) => { if (!moneyStore.write({ ...moneyStore.read(), [activeSiteId]: { ...money, ...next } })) toast("error", "Brauzerda joy qolmadi, saqlanmadi"); };

  const dates = Array.from({ length: days }, (_, index) => { const date = new Date(); date.setDate(date.getDate() - days + 1 + index); return isoDay(date); });
  const past = new Date();
  past.setDate(past.getDate() - days * 2 + 1);
  const before = isoDay(past);
  const dayOfOrder = (order: Order) => (order.at ? isoDay(new Date(order.at)) : "");
  const sales = orders.filter((order) => paid(order) > 0 && dayOfOrder(order) >= dates[0]);
  const oldSales = orders.filter((order) => paid(order) > 0 && dayOfOrder(order) >= before && dayOfOrder(order) < dates[0]);
  const costs = money.costs.filter((cost) => cost.date >= dates[0] && cost.date <= dates[dates.length - 1]).sort((a, b) => b.date.localeCompare(a.date));
  const oldCosts = money.costs.filter((cost) => cost.date >= before && cost.date < dates[0]);
  const add = (list: number[]) => list.reduce((sum, value) => sum + value, 0);
  const income = add(sales.map(paid));
  const spent = add(costs.map((cost) => cost.sum));
  const profit = income - spent;
  const oldIncome = add(oldSales.map(paid));
  const oldSpent = add(oldCosts.map((cost) => cost.sum));
  const margin = income ? Math.round((profit / income) * 1000) / 10 : null;

  const line = dates.map((date) => {
    const came = add(sales.filter((order) => dayOfOrder(order) === date).map(paid));
    const went = add(costs.filter((cost) => cost.date === date).map((cost) => cost.sum));
    return { date, came, went, left: came - went };
  });
  const ticks = scale(Math.min(...line.map((day) => day.left)), Math.max(...line.map((day) => Math.max(day.came, day.went))));
  const peak = line.findIndex((day) => day.came === Math.max(...line.map((one) => one.came)));
  const kinds = COSTS.map(([id, name, color]) => ({ id, label: name, color, value: add(costs.filter((cost) => cost.kind === id).map((cost) => cost.sum)) })).filter((kind) => kind.value);
  const ways = PAYS.map((id) => ({ id, value: add(sales.filter((order) => order.payment === id).map(paid)) })).sort((a, b) => b.value - a.value);
  /** What each till holds: the start, plus the delivered orders, minus the spendings. */
  const tills = PAYS.map((id) => ({ id, value: (money.start[id] ?? 0) + add(orders.filter((order) => order.status === "yakunlangan" && order.payment === id).map(paid)) - add(money.costs.filter((cost) => cost.from === id).map((cost) => cost.sum)) }));
  /** Same notes together: "Go'sht" bought ten times is one line. */
  const groups = new Map<string, { name: string; kind: CostKind; sum: number }>();
  for (const cost of costs) { const name = cost.note || label(cost.kind); const old = groups.get(name); groups.set(name, { name, kind: cost.kind, sum: (old?.sum ?? 0) + cost.sum }); }
  const main = [...groups.values()].sort((a, b) => b.sum - a.sum).slice(0, 5);
  const oldMargin = oldIncome ? ((oldIncome - oldSpent) / oldIncome) * 100 : null;
  const step = margin === null || oldMargin === null || !oldSpent ? null : Math.round((margin - oldMargin) * 10) / 10 || null;
  const share = (value: number, of: number) => (of ? Math.round((value / of) * 1000) / 10 : 0);
  const report = () => downloadTable(`moliya-${days}-kun.csv`, [["Sana", "Turi", "Izoh", "Kirim", "Chiqim", "To'lov usuli"], ...[...sales.map((order) => [dayOfOrder(order), "Buyurtma", `№${order.number}, ${order.customer}`, order.total, "", PAY[order.payment]]), ...costs.map((cost) => [cost.date, label(cost.kind), cost.note, "", cost.sum, PAY[cost.from]])].sort((a, b) => String(b[0]).localeCompare(String(a[0]))), [], ["Jami", "", "", income, spent, ""], ["Sof foyda", "", "", profit, "", ""]]);

  const addButton = <button type="button" data-cost onClick={() => setForm(true)} className={cn(redButton, "h-[46px] px-5 text-[15px]")}><Plus className="size-5" /> Xarajat qo&apos;shish</button>;
  const costRow = (cost: Cost) => <li key={cost.id} className="flex items-center gap-3 py-2.5 text-[14.5px]"><span className="size-3 shrink-0 rounded-full" style={{ background: COSTS.find(([id]) => id === cost.kind)?.[2] }} /><span className="min-w-0 flex-1"><b className="block truncate font-semibold text-ink">{cost.note || label(cost.kind)}</b><span className="text-[13px] text-muted">{human(cost.date)} · {cost.note ? `${label(cost.kind)} · ` : ""}{PAY[cost.from]}</span></span><b className="whitespace-nowrap">{som(cost.sum)}</b>{tab === "Xarajatlar" ? (ask === cost.id ? <button type="button" data-cost-remove onClick={() => { write({ costs: money.costs.filter((one) => one.id !== cost.id) }); setAsk(""); toast("success", "Xarajat o'chirildi"); }} className="h-10 rounded-[10px] bg-[#d92d20] px-3 text-[13.5px] font-semibold text-white">O&apos;chirilsinmi?</button> : <button type="button" aria-label={`${cost.note || label(cost.kind)}: o'chirish`} onClick={() => setAsk(cost.id)} className="grid size-10 place-items-center rounded-[10px] text-[#b3261a] hover:bg-[#ffece8]"><Trash2 className="size-[18px]" /></button>) : null}</li>;
  const flow = (text: string, value: string, Icon: LucideIcon, tone: string) => <div className="flex items-center gap-3 border-b border-line/60 py-[7px] text-[16px]"><span className={cn("grid size-[34px] place-items-center rounded-full", tone)}><Icon className="size-5" /></span><span className="flex-1 text-ink">{text}</span><b className="whitespace-nowrap text-[16px]">{value}</b></div>;
  const tillCard = (edit: boolean) => (
    <Card className={cn("min-w-0", edit ? "xl:col-span-14" : "xl:col-span-6")}>
      <Title icon={Wallet} text="Kassa va balanslar" sub={edit ? "Boshlang'ich qoldiq + yetkazilgan buyurtmalar − xarajatlar" : undefined} />
      <ul className="mt-2 divide-y divide-line/60">{tills.map(({ id, value }) => <li key={id} data-till={id} className="flex flex-wrap items-center gap-2.5 py-[7px] text-[15px]"><PayMark id={id} size={26} /><span className="min-w-0 flex-1 truncate text-ink">{PAY[id]}</span>{edit ? <label className="flex items-center gap-2 text-[13px] text-muted">Boshida<input aria-label={`${PAY[id]}: boshlang'ich qoldiq`} inputMode="numeric" placeholder="0" value={spaced(money.start[id])} onChange={(event) => write({ start: { ...money.start, [id]: digits(event.target.value) } })} className={cn(box, "h-[40px] !w-[130px] text-right")} /></label> : null}<b className={cn("whitespace-nowrap", value < 0 && "text-[#c4271a]")}>{som(value)}</b></li>)}</ul>
    </Card>
  );

  return (
    <Page red>
      <FoodHead icon={Wallet} title="Moliya" sub="Daromad, xarajat, foyda va pullar harakatini to'liq nazorat qiling." brief="Daromad, xarajat va foydani nazorat qiling." />
      <Tabs items={TABS} value={tab} set={setTab}>
        <label className="relative flex h-[50px] items-center gap-3 rounded-[12px] border border-line bg-white pl-[14px] pr-9 text-ink"><CalendarDays className="size-[22px]" /><span className="leading-[1.25]"><select aria-label="Davr" value={days} onChange={(event) => setDays(Number(event.target.value))} className="-ml-0.5 appearance-none bg-transparent text-[15px] font-medium outline-none"><option value={7}>So&apos;nggi 7 kun</option><option value={30}>So&apos;nggi 30 kun</option><option value={90}>So&apos;nggi 90 kun</option></select><span className="block text-[13.5px] text-body">{human(dates[0])} – {human(dates[days - 1])}, {dates[days - 1].slice(0, 4)}</span></span><ChevronDown className="pointer-events-none absolute right-3 size-4" /></label>
        {addButton}
      </Tabs>
      <Tiles className="xl:grid-cols-[minmax(0,336fr)_minmax(0,332fr)_minmax(0,335fr)_minmax(0,324fr)]" items={[
        ["Jami tushum", som(income), Coins, <Change key="a" now={income} before={oldIncome} title="Oldingi shuncha kunga nisbatan" />, "green"],
        ["Jami xarajat", som(spent), Wallet, <Change key="b" now={spent} before={oldSpent} title="Oldingi shuncha kunga nisbatan" />],
        ["Sof foyda", som(profit), BarChart3, oldIncome - oldSpent > 0 ? <Change key="c" now={profit} before={oldIncome - oldSpent} title="Oldingi shuncha kunga nisbatan" /> : undefined, "orange"],
        ["Foyda marjasi", margin === null ? "—" : `${margin}%`, Percent, step === null ? undefined : <span key="d" title="Oldingi shuncha kunga nisbatan" className={cn("rounded-full px-2 py-0.5 text-[13.5px] font-semibold", step > 0 ? "bg-[#dbf8dc] text-[#11981b]" : "bg-[#ffe7e6] text-[#e02020]")}>{step > 0 ? "+" : ""}{step} p.p.</span>],
      ]} />

      <div className="mt-[14px] grid grid-cols-1 items-stretch gap-[14px] lg:grid-cols-2 xl:grid-cols-[repeat(24,minmax(0,1fr))]">
        {tab === "Umumiy ko'rinish" ? (
          <>
            <Card className="min-w-0 lg:col-span-2 xl:col-span-10">
              <Title icon={TrendingUp} text="Daromad, xarajat va foyda dinamikasi" />
              <div className="mb-3 mt-1 flex flex-wrap gap-5 text-[14.5px] sm:pl-[90px]">{[["Daromad", accent], ["Xarajat", "#ffa45c"], ["Sof foyda", "#16a523"]].map(([name, color]) => <span key={name} className="flex items-center gap-2"><span className="size-3 rounded-full" style={{ background: color }} />{name}</span>)}</div>
              <AreaChart data={line.map((day) => ({ label: human(day.date), value: day.came }))} more={[{ values: line.map((day) => day.went), color: "#ffa45c" }, { values: line.map((day) => day.left), color: "#16a523" }]} ticks={ticks} format={short} color={accent} font={13} width={600} height={196} labelEvery={days === 7 ? 1 : days === 30 ? 4 : 15} active={income ? peak : undefined} tip={income ? { title: human(line[peak].date), text: som(line[peak].came), lines: [[accent, `Daromad: ${som(line[peak].came)}`], ["#ffa45c", `Xarajat: ${som(line[peak].went)}`], ["#16a523", `Sof foyda: ${som(line[peak].left)}`]] } : undefined} />
              {!income && !spent ? <p className="text-center text-[13.5px] text-muted">Bu davrda hali kirim ham, chiqim ham yo&apos;q.</p> : null}
            </Card>
            <Card className="min-w-0 xl:col-span-8">
              <Title icon={ArrowLeftRight} text="Xarajatlar tarkibi" right={kinds.length ? <button type="button" data-parts onClick={() => setParts(true)} className="flex items-center gap-1 pt-1 text-[14.5px] font-medium text-ink">Batafsil <ChevronRight className="size-4" /></button> : undefined} />
              {kinds.length ? (
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-4 min-[93.75rem]:flex-nowrap">
                  <Donut size={166} thickness={28} slices={kinds}><span><b className="block text-[17px] leading-tight text-ink">{som(spent, false)}</b><span className="text-[15px] text-ink">so&apos;m</span></span></Donut>
                  <ul className="min-w-0 flex-1 divide-y divide-line/60 text-[14px]">{kinds.map((kind) => <li key={kind.id} className="flex items-center gap-2 py-[6px]"><span className="size-3 shrink-0 rounded-full" style={{ background: kind.color }} /><span className="flex-1 whitespace-nowrap tracking-[-0.02em] text-ink">{kind.label}</span><b className="font-semibold">{share(kind.value, spent)}%</b></li>)}</ul>
                </div>
              ) : <div className="grid min-h-[200px] place-items-center text-center text-[14.5px] text-muted"><span>Xarajatlarni yozib boring, foyda aniq chiqadi.<span className="mt-3 flex justify-center">{addButton}</span></span></div>}
            </Card>
            {tillCard(false)}
            <Card className="min-w-0 xl:col-span-8">
              <Title icon={ArrowLeftRight} text="Pul oqimi (Cash Flow)" />
              <div className="mt-2">{flow("Kirim (daromad)", som(income), ArrowUp, "bg-[#e3f8e4] text-[#11981b]")}{flow("Chiqim (xarajat)", som(spent), ArrowDown, "bg-[#ffe9e8] text-[#f2170b]")}</div>
              <div className="mt-1 flex items-center gap-3 rounded-[13px] bg-[linear-gradient(90deg,#ffe9e8,#fff3f2_45%,#eefaef)] px-4 py-[11px] text-[16.5px]"><Sigma className="size-[22px] text-[#f2170b]" /><b className="flex-1 text-ink">Sof oqim</b><b className={cn("whitespace-nowrap text-[21px] tracking-[-0.03em]", profit < 0 ? "text-[#c4271a]" : "text-[#11981b]")}>{profit > 0 ? "+" : ""}{som(profit)}</b></div>
            </Card>
            <Card className="min-w-0 xl:col-span-8">
              <Title icon={CreditCard} text="To'lov usullari bo'yicha tushum" />
              <ul className="mt-1 divide-y divide-line/60">{ways.map(({ id, value }, index) => <li key={id} className="flex items-center gap-3 py-[4px] text-[15px]"><PayMark id={id} size={26} /><span className="w-[84px] truncate text-ink">{PAY[id]}</span><span className="min-w-[54px] flex-1 leading-[1.25]"><b className="font-semibold">{share(value, income)}%</b><span className="mt-[2px] block h-[5px] overflow-hidden rounded-full bg-[#dcdbea]"><span className="block h-full rounded-full" style={{ width: `${share(value, income)}%`, background: BARS[index] }} /></span></span><span className="w-[118px] whitespace-nowrap text-right text-ink">{som(value)}</span></li>)}</ul>
            </Card>
            <Card className="min-w-0 xl:col-span-8">
              <Title icon={ShoppingBasket} text={`Asosiy xarajatlar (oxirgi ${days} kun)`} right={<button type="button" onClick={() => setTab("Xarajatlar")} className="flex items-center gap-1 pt-1 text-[14.5px] font-medium text-ink">Barchasi <ChevronRight className="size-4" /></button>} />
              {main.length ? <ul className="mt-1 divide-y divide-line/60">{main.map((item) => { const Icon = MARKS[item.kind]; return <li key={item.name} className="flex items-center gap-3 py-[4px] text-[15px]"><ToneIcon icon={Icon} size={28} /><span className="min-w-0 flex-1 truncate text-ink">{item.name}</span><span className="whitespace-nowrap text-ink">{som(item.sum)}</span></li>; })}</ul> : <p className="grid min-h-[150px] place-items-center text-[14.5px] text-muted">Hali xarajat yozilmagan.</p>}
            </Card>
            <Card className="min-w-0 px-[18px] p-[13px] xl:col-span-13">
              <Title icon={Target} text="Foyda tahlili" />
              <div className="mt-1.5 grid gap-3 sm:grid-cols-3">{([["Sof foyda", som(profit), BarChart3, "green", "bg-[#eefaef]"], ["Foyda marjasi", margin === null ? "—" : `${margin}%`, Percent, "orange", "bg-[#faf9fd]"], ["Bitta buyurtmadan", sales.length ? som(Math.round(profit / sales.length)) : "—", Coins, "orange", "bg-[#faf9fd]"]] as const).map(([name, value, Icon, tone, back]) => <div key={name} className={cn("flex items-center gap-3 rounded-[14px] px-3 py-[7px]", back)}><ToneIcon icon={Icon} tone={tone} size={46} /><span className="min-w-0"><span className="block truncate text-[14px] text-ink">{name}</span><b className="block whitespace-nowrap text-[19px] leading-[1.25] tracking-[-0.03em] text-ink">{value}</b></span></div>)}</div>
            </Card>
            <Card className="min-w-0 p-[10px] xl:col-span-11">
              <div className="flex h-full flex-wrap items-center gap-4 rounded-[13px] bg-[linear-gradient(90deg,#ffe9e8,#ffdedd)] px-4 py-3"><div className="min-w-[220px] flex-1"><Title icon={FileText} text="Moliyaviy hisobotlar" /><p className="mt-1 text-[15px] leading-[1.4] text-ink">Tanlangan davrdagi barcha kirim va chiqimni Excel jadvalida yuklab oling.</p></div><button type="button" onClick={report} className="flex h-[44px] items-center gap-2.5 rounded-[12px] border border-[#f59a97] bg-[#fff4f3] px-5 text-[15.5px] font-semibold text-[#e0140c]"><Download className="size-5" /> Hisobotni yuklash</button></div>
            </Card>
          </>
        ) : null}
        {tab === "Daromadlar" ? (
          <Card className="min-w-0 lg:col-span-2 xl:col-span-full">
            <Title icon={TrendingUp} text="Daromadlar" sub={`${sales.length} ta buyurtma`} right={<button type="button" onClick={report} className={cn(plainButton, "h-[42px] px-4 text-[14.5px]")}><Download className="size-[18px]" /> Excel</button>} />
            {sales.length ? <ul className="mt-2 divide-y divide-line/60">{sales.slice(0, 100).map((order) => <li key={order.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 text-[14.5px]"><b className="w-[84px]">№{order.number}</b><span className="w-[130px] text-muted">{timeOf(order)}</span><span className="min-w-[120px] flex-1 truncate">{order.customer}</span><span className="flex items-center gap-2"><PayMark id={order.payment} size={22} />{PAY[order.payment]}</span><span className="text-muted">{foodStatus[order.status]}</span><b className="ml-auto whitespace-nowrap">{som(order.total)}</b></li>)}</ul> : <p className="grid min-h-[180px] place-items-center text-[15px] text-muted">Bu davrda tushum yo&apos;q.</p>}
          </Card>
        ) : null}
        {tab === "Xarajatlar" ? (
          <Card className="min-w-0 lg:col-span-2 xl:col-span-full">
            <Title icon={ReceiptText} text="Xarajatlar" sub={`${costs.length} ta yozuv, ${som(spent)}`} right={addButton} />
            {costs.length ? <ul className="mt-2 divide-y divide-line/60">{costs.map(costRow)}</ul> : <p className="grid min-h-[180px] place-items-center text-[15px] text-muted">Hali xarajat yozilmagan. Birinchisini qo&apos;shing.</p>}
          </Card>
        ) : null}
        {tab === "Kassa" ? tillCard(true) : null}
      </div>
      <p className="mt-2 text-[13px] text-muted">Tushum saytdan kelgan buyurtmalardan olinadi. Xarajat va qoldiqlar shu brauzerda saqlanadi.</p>
      {parts ? (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/45 p-3 max-md:bg-[linear-gradient(#2a0b10_0_40px,#f7f6fc_40px)] max-md:p-0 max-md:pt-[10px]" onClick={(event) => { if (event.target === event.currentTarget) setParts(false); }}>
          <section data-cost-parts className="mx-auto max-w-[560px] space-y-[12px] rounded-[20px] bg-[#f7f6fc] p-[16px] max-md:min-h-[calc(100dvh/var(--base-ui)-10px)] max-md:rounded-b-none max-md:rounded-t-[24px]">
            <header className="flex items-start gap-2"><button type="button" aria-label="Orqaga" onClick={() => setParts(false)} className="-ml-1 grid size-[40px] shrink-0 place-items-center"><ArrowLeft className="size-[26px] text-ink" /></button><span><h2 className="text-[27px] font-bold leading-[1.15] tracking-[-0.03em] text-ink">Xarajatlar tarkibi</h2><p className="text-[15.5px] text-body">Jami xarajatlar bo&apos;yicha batafsil tahlil.</p></span></header>
            <label className="relative flex h-[62px] items-center gap-3 rounded-[16px] bg-white pl-[16px] pr-10 text-ink shadow-[0_2px_12px_rgba(70,40,90,.06)]"><CalendarDays className="size-[26px]" /><span className="leading-[1.25]"><select aria-label="Davr" value={days} onChange={(event) => setDays(Number(event.target.value))} className="-ml-0.5 appearance-none bg-transparent text-[18px] font-semibold outline-none"><option value={7}>So&apos;nggi 7 kun</option><option value={30}>So&apos;nggi 30 kun</option><option value={90}>So&apos;nggi 90 kun</option></select><span className="block text-[15px] text-body">{human(dates[0])} – {human(dates[dates.length - 1])}, {dates[0].slice(0, 4)}</span></span><ChevronDown className="pointer-events-none absolute right-4 size-5" /></label>
            <div className="rounded-[16px] bg-white p-[14px] shadow-[0_2px_12px_rgba(70,40,90,.06)]">
              {kinds.length ? (
                <div className="flex items-center gap-3">
                  <Donut size={170} thickness={26} slices={kinds}><span><b className="block text-[18px] leading-tight text-ink">{som(spent, false)}</b><span className="text-[14px] text-ink">so&apos;m<span className="block">Jami xarajat</span></span></span></Donut>
                  <ul className="min-w-0 flex-1 space-y-[9px] text-[14.5px]">{kinds.map((kind) => <li key={kind.id} className="flex items-center gap-2"><span className="size-[13px] shrink-0 rounded-full" style={{ background: kind.color }} /><span className="min-w-0 flex-1 leading-[1.2] tracking-[-0.02em] text-ink">{kind.label}</span><b className="font-semibold">{share(kind.value, spent)}%</b></li>)}</ul>
                </div>
              ) : <p className="py-10 text-center text-[15px] text-muted">Bu davrda xarajat yozilmagan.</p>}
            </div>
            <div className="rounded-[16px] bg-white p-[14px] shadow-[0_2px_12px_rgba(70,40,90,.06)]">
              <Title icon={ShoppingBasket} text={`Asosiy xarajatlar (oxirgi ${days} kun)`} />
              <ul className="mt-2 divide-y divide-line/60">{main.map((item) => { const Icon = MARKS[item.kind]; return <li key={item.name}><button type="button" onClick={() => { setParts(false); setTab("Xarajatlar"); }} className="flex w-full items-center gap-3 py-[11px] text-left text-[16px]"><Icon className="size-[24px] shrink-0 text-[#f2170b]" /><span className="min-w-0 flex-1 truncate text-ink">{item.name}</span><b className="whitespace-nowrap font-semibold text-ink">{som(item.sum)}</b><ChevronRight className="size-5 shrink-0" /></button></li>; })}</ul>
              {!main.length ? <p className="py-6 text-center text-[15px] text-muted">Hali xarajat yo&apos;q.</p> : null}
            </div>
            <button type="button" onClick={report} className="flex h-[56px] w-full items-center justify-center gap-2.5 rounded-[15px] border-2 border-[#f2170b] bg-white text-[19px] font-semibold text-[#e0140c]"><Download className="size-[22px]" /> Hisobot yaratish</button>
          </section>
        </div>
      ) : null}
      {form ? <CostForm onClose={() => setForm(false)} onSave={(cost) => { write({ costs: [{ ...cost, id: newId("x") }, ...money.costs] }); setForm(false); toast("success", "Xarajat qo'shildi"); }} /> : null}
    </Page>
  );
}
