"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Ban, CalendarDays, Check, CircleCheck, Copy, CreditCard, Download, MapPin, MessageSquare, Minus, PackageCheck, Phone, Plus, Printer, ShoppingCart, Truck, UserRound, Wallet, X } from "lucide-react";
import { PayLogo } from "./atir-kit";
import { FirstTwo } from "./first-two";
import { Ask, Card, Empty, Face, Field, Find, Head, Pages, Photo, Pick, Pill, STATUS_TONE, Sheet, Stat, Stats, Tabs, Title, box, card, lineBtn, mainBtn, muted, softBtn } from "./shop-kit";
import { cn } from "@/lib/cn";
import { PAY, PAYS, billOf, dishesOf, isDish, rulesOf } from "@/lib/checkout";
import { isTrial, type Order, type OrderStatus, type PaymentMethod } from "@/lib/data/types";
import { withDeals } from "@/lib/deals";
import { downloadTable } from "@/lib/device";
import { money } from "@/lib/format";
import { colorsOf, priceOf, sizesOf, type Choice } from "@/lib/goods";
import { reloadOrders } from "@/lib/online";
import { useSite, useWords } from "@/lib/own";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { DAY, useShopData, whenText, type ShopData } from "@/lib/shop-panel";

const FLOW: OrderStatus[] = ["yangi", "jarayonda", "yolda", "yakunlangan"];
const ICON = { yangi: ShoppingCart, jarayonda: CircleCheck, tayyor: PackageCheck, yolda: Truck, yakunlangan: PackageCheck, bekor: Ban };
const SIZE = 10;
const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
const isCall = (order: Order) => order.items.some((item) => /qo'ng'iroq so'rovi/.test(item.name));
const photoOf = (app: ShopData, order: Order) => { const first = order.items[0]; return first?.image || app.products.find((product) => product.name === first?.name)?.image; };

export function ShopOrders() {
  const params = useSearchParams();
  const app = useShopData();
  const id = params.get("id");
  const order = id ? app.orders.find((one) => one.id === id) : undefined;
  return order ? <Detail key={order.id} app={app} order={order} /> : <List app={app} start={params.get("yangi") === "1"} />;
}

/* ------------------------------------------------------------ list */

function List({ app, start }: { app: ShopData; start: boolean }) {
  const { orders, style, kept } = app;
  const words = useWords();
  const router = useRouter();
  const [tab, setTab] = useState<"" | OrderStatus>("");
  const [text, setText] = useState("");
  const [span, setSpan] = useState("0");
  const [pay, setPay] = useState("");
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(start);
  const [now] = useState(() => Date.now());
  const count = (status: OrderStatus) => orders.filter((order) => order.status === status).length;
  const shown = useMemo(() => {
    const key = text.trim().toLowerCase();
    const digits = key.replace(/\D/g, "");
    return orders.filter((order) => (!tab || order.status === tab) && (!pay || order.payment === pay) && (span === "0" || (order.at && now - Date.parse(order.at) < Number(span) * DAY)) && (!key || `${order.number} ${order.customer}`.toLowerCase().includes(key) || (digits.length > 2 && order.phone.replace(/\D/g, "").includes(digits))));
  }, [orders, tab, pay, span, text, now]);
  const last = Math.max(1, Math.ceil(shown.length / SIZE));
  const at = Math.min(page, last);
  const rows = shown.slice((at - 1) * SIZE, at * SIZE);
  const reset = <T,>(set: (value: T) => void) => (value: T) => { set(value); setPage(1); };
  const cards: OrderStatus[] = words.service ? ["yangi", "jarayonda", "yolda", "yakunlangan"] : ["yangi", "jarayonda", "yolda", "yakunlangan"];
  const save = () => downloadTable(`${words.list.toLowerCase()}.csv`, [["Raqam", "Sana", "Mijoz", "Telefon", "Tarkibi", "Manzil", "To'lov", "To'langan", "Holat", "Summa"], ...shown.map((order) => [order.number, whenText(order.at), order.customer, order.phone, order.items.map((item) => `${item.name}${item.meta ? ` (${item.meta})` : ""} x ${item.qty}`).join(", "), order.address, PAY[order.payment], (kept.paid[order.id] || order.paidAt) ? "Ha" : "Yo'q", words.status[order.status], order.total])]);
  const open = (order: Order) => router.push(`/kabinet/buyurtmalar?id=${order.id}`);
  return (
    <>
      <Head title={words.list}>
        <button type="button" disabled={!shown.length} onClick={save} className={cn(lineBtn, "h-[48px] px-5 text-[15.5px]")}><Download className="size-5" /><span className="max-md:sr-only">Excel</span></button>
        <button type="button" onClick={() => setAdding(true)} className={cn(mainBtn, "h-[48px] px-5 text-[15.5px]")}><Plus className="size-5" /><span>Yangi<span className="max-md:hidden"> {words.one.toLowerCase()}</span></span></button>
      </Head>
      <Stats>{cards.map((status) => <Stat key={status} icon={ICON[status]} tone={STATUS_TONE[status]} label={words.status[status]} value={`${count(status)} ta`} on={tab === status} onClick={() => reset(setTab)(tab === status ? "" : status)} />)}</Stats>
      <Card className="max-md:!border-0 max-md:!bg-transparent max-md:!shadow-none">
        <div className="max-md:-mx-4"><Tabs label="Holat" value={tab} set={reset(setTab)} items={[["", "Hammasi", orders.length], ...([...cards, ...(count("tayyor") ? ["tayyor" as const] : []), "bekor"] as OrderStatus[]).map((status) => [status, words.status[status], count(status)] as const)]} /></div>
        <div className="grid grid-cols-2 gap-2.5 py-3 md:flex md:p-4"><Find value={text} set={reset(setText)} hint="Raqam, mijoz yoki telefon" className="col-span-2 md:max-w-[440px] md:flex-1" /><span className="hidden flex-1 md:block" /><Pick label="Sana" icon={CalendarDays} value={span} set={reset(setSpan)} options={[["0", "Barcha sana"], ["1", "24 soat"], ["7", "7 kun"], ["30", "30 kun"]]} className="md:w-[180px]" /><Pick label="To'lov usuli" icon={Wallet} value={pay} set={reset(setPay)} options={[["", "Barcha to'lov"], ...PAYS.map((one) => [one, PAY[one]] as const)]} className="md:w-[190px]" /></div>

        {rows.length ? (
          <>
            <table className="hidden w-full text-left text-[15.5px] min-[1400px]:table">
              <thead><tr className="bg-[#F3F0FB] text-[14.5px] font-bold text-[#3B3463] [&>th]:h-[44px] [&>th]:px-3"><th className="!pl-5">Raqami</th><th>Mijoz</th><th>Tarkibi</th><th>Summa</th><th>To&apos;lov</th><th>Holat</th><th className="!pr-5 text-right">Keyingi qadam</th></tr></thead>
              <tbody>{rows.map((order) => { const first = dishesOf(order)[0] ?? order.items[0]; const next = words.next[order.status]; const more = dishesOf(order).length - 1; return (
                <tr key={order.id} onClick={() => open(order)} className="cursor-pointer border-t border-[#EDE8F7] hover:bg-[#FBF8FF] [&>td]:px-3 [&>td]:py-2.5">
                  <td className="!pl-5"><button type="button" onClick={(event) => { event.stopPropagation(); open(order); }} className="block font-extrabold tabular-nums hover:underline">№{order.number}</button><span className={cn("whitespace-nowrap text-[14px]", muted)}>{whenText(order.at) || order.time}</span></td>
                  <td><span className="flex items-center gap-3"><Face name={order.customer} size={42} /><span className="min-w-0 leading-tight"><b className="block max-w-[170px] truncate">{order.customer}</b><span className={cn("whitespace-nowrap text-[14px] tabular-nums", muted)}>{order.phone}</span></span></span></td>
                  <td><span className="flex items-center gap-3"><Photo src={photoOf(app, order)} size={46} /><span className="min-w-0 leading-tight"><b className="block max-w-[190px] truncate font-semibold">{isCall(order) ? "Qayta qo'ng'iroq" : first?.name}</b><span className={cn("block max-w-[190px] truncate text-[14px]", muted)}>{isCall(order) ? "Mijoz kutmoqda" : [first?.meta, more > 0 ? `yana ${more} ta` : `${first?.qty ?? 1} dona`].filter(Boolean).join(", ")}</span></span></span></td>
                  <td className="whitespace-nowrap font-bold tabular-nums">{order.total ? money(order.total, style.currency) : "—"}</td>
                  <td>{order.total ? <span className="flex items-center gap-2.5"><PayLogo id={order.payment} size={26} /><span className="leading-tight"><span className="block text-[15px]">{PAY[order.payment]}</span><span className={cn("text-[14px] font-bold", (kept.paid[order.id] || order.paidAt) ? "text-[#0B6A1C]" : "text-[#8A4B00]")}>{(kept.paid[order.id] || order.paidAt) ? "To'langan" : "Kutilmoqda"}</span></span></span> : "—"}</td>
                  <td><Pill tone={STATUS_TONE[order.status]}>{words.status[order.status]}</Pill></td>
                  <td className="!pr-5 text-right">{next ? <button type="button" onClick={(event) => { event.stopPropagation(); void app.move(order, next[0]); }} className={cn(order.status === "yangi" ? mainBtn : lineBtn, "h-11 px-4 text-[15px]")}>{next[1]}</button> : null}</td>
                </tr>); })}</tbody>
            </table>
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2 md:p-4 md:pt-0 min-[1400px]:hidden">{rows.map((order) => { const next = words.next[order.status]; return (
              <li key={order.id} className={cn(card, "p-3")}>
                <button type="button" onClick={() => open(order)} className="flex w-full items-start gap-3 text-left">
                  <Photo src={photoOf(app, order)} size={66} />
                  <span className="min-w-0 flex-1 leading-tight"><span className="flex items-center justify-between gap-2"><b className="text-[15.5px] tabular-nums">№{order.number}{isTrial(order) ? <span className="ml-1.5 font-semibold text-[#8A4B00]">sinov</span> : null}</b><Pill tone={STATUS_TONE[order.status]}>{words.status[order.status]}</Pill></span><b className="mt-0.5 block truncate text-[17px] font-bold">{order.customer}</b><span className="mt-1 flex items-center justify-between gap-2"><b className="flex items-center gap-1.5 whitespace-nowrap text-[16.5px] tabular-nums tracking-[-0.02em]">{order.total ? money(order.total, style.currency) : isCall(order) ? "Qo'ng'iroq kutyapti" : ""}{(kept.paid[order.id] || order.paidAt) ? <CircleCheck aria-label="To'langan" className="size-[18px] text-[#13892B]" /> : null}</b><span className={cn("whitespace-nowrap text-[14px]", muted)}>{whenText(order.at) || order.time}</span></span></span>
                </button>
                <div className="mt-3 flex gap-2"><a href={tel(order.phone)} aria-label={`${order.customer}ga qo'ng'iroq`} className={cn(softBtn, "h-12 text-[15.5px]", next ? "w-14" : "flex-1")}><Phone className="size-5 text-[#0B6A1C]" />{next ? null : order.phone}</a>{next ? <button type="button" onClick={() => void app.move(order, next[0])} className={cn(order.status === "yangi" ? mainBtn : lineBtn, "h-12 flex-1 text-[16px]")}>{next[1]}</button> : null}</div>
              </li>); })}</ul>
            <div className="border-[#EDE8F7] md:border-t"><Pages page={at} set={setPage} total={shown.length} size={SIZE} word={words.one.toLowerCase()} /></div>
          </>
        ) : orders.length ? <Empty icon={ShoppingCart} title="Hech narsa topilmadi" text="Boshqa so'z yozing yoki filtrlarni olib tashlang."><button type="button" onClick={() => { setTab(""); setText(""); setSpan("0"); setPay(""); }} className={cn(lineBtn, "h-12 px-5 text-[15.5px]")}>Filtrlarni tozalash</button></Empty> : <Empty icon={ShoppingCart} title={`Hali ${words.one.toLowerCase()} yo'q`} text={words.empty} />}
      </Card>
      {adding ? <NewOrder app={app} close={() => { setAdding(false); if (start) router.replace("/kabinet/buyurtmalar"); }} /> : null}
    </>
  );
}

/* ------------------------------------------------------------ one order */

const safe = (value: string) => value.replace(/[&<>"]/g, (one) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[one]!);
function printBill(order: Order, shop: string, phone: string, cash: (value: number) => string) {
  const page = window.open("", "_blank", "width=420,height=720");
  if (!page) return false;
  page.document.write(`<!doctype html><meta charset="utf-8"><title>Chek ${safe(order.number)}</title><style>body{font:15px/1.45 sans-serif;margin:18px;max-width:340px;color:#000}h1{font-size:20px;margin:0}table{width:100%;border-collapse:collapse;margin:12px 0}td{padding:5px 0;border-bottom:1px dashed #999;vertical-align:top}td:last-child{text-align:right;white-space:nowrap}p{margin:3px 0}b.t{display:flex;justify-content:space-between;font-size:18px}</style><h1>${safe(shop)}</h1><p>${safe(phone)}</p><p>Buyurtma №${safe(order.number)}<br>${safe(whenText(order.at))}</p><p>${safe(order.customer)}, ${safe(order.phone)}</p>${order.address ? `<p>${safe(order.address)}</p>` : ""}<table>${order.items.map((item) => `<tr><td>${safe(item.name)}${item.meta ? `<br><small>${safe(item.meta)}</small>` : ""}${isDish(item) ? ` x ${item.qty}` : ""}</td><td>${safe(cash(item.price * item.qty))}</td></tr>`).join("")}</table><b class="t"><span>Jami</span><span>${safe(cash(order.total))}</span></b><p>To'lov: ${safe(PAY[order.payment])}</p><p><small>Fiskal chek emas.</small></p>`);
  page.document.close();
  page.focus();
  page.print();
  return true;
}

function Detail({ app, order }: { app: ShopData; order: Order }) {
  const { style, kept, clients, toast } = app;
  const words = useWords();
  const site = useSite();
  const cash = (value: number) => money(value, style.currency);
  const next = words.next[order.status];
  const [want, setWant] = useState<OrderStatus>(next?.[0] ?? order.status);
  const [stop, setStop] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const goods = dishesOf(order);
  const extra = order.items.filter((item) => !isDish(item));
  const client = clients.find((one) => one.id === (cleanPhone(order.phone) || order.phone));
  const paid = (kept.paid[order.id] || order.paidAt);
  const at = FLOW.indexOf(order.status === "tayyor" ? "jarayonda" : order.status);
  const stepAt = (status: OrderStatus) => (status === "yangi" ? order.at : kept.steps[order.id]?.find((step) => step.status === status)?.at);
  const change = async (status: OrderStatus) => { if (status === "bekor") { setStop(true); return; } await app.move(order, status); setWant(words.next[status]?.[0] ?? status); };
  const pickup = !order.address && !isCall(order);
  const bill = () => { if (!printBill(order, site.name, site.phone, cash)) toast("error", "Brauzer yangi oynani to'sdi. Ruxsat berib, qayta bosing."); };
  const row = "flex items-start gap-3 text-[16px]";
  return (
    <>
      <Head title={words.one} back="/kabinet/buyurtmalar">
        <button type="button" onClick={bill} className={cn(lineBtn, "h-[48px] px-5 text-[15.5px]")}><Printer className="size-5" /><span className="max-md:sr-only">Chek chiqarish</span></button>
        {next ? <button type="button" onClick={() => void change(next[0])} className={cn(mainBtn, "h-[48px] px-5 text-[15.5px]")}>{next[0] === "yolda" ? <Truck className="size-5" /> : <Check className="size-5" strokeWidth={3} />}{next[1]}</button> : null}
      </Head>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="contents xl:grid xl:gap-4">
          <Card className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3.5 max-xl:order-1 md:px-5"><b className="text-[25px] font-black tabular-nums tracking-[-0.04em]">№{order.number}</b><Pill tone={STATUS_TONE[order.status]} className="!min-h-[32px] !text-[15.5px]">{words.status[order.status]}</Pill>{isTrial(order) ? <Pill tone="amber">Sizning sinovingiz</Pill> : null}<span className={cn("flex items-center gap-2 text-[15.5px] md:ml-auto", muted)}><CalendarDays className="size-5" />{whenText(order.at) || order.time}</span><button type="button" aria-label="Raqamdan nusxa olish" onClick={() => void navigator.clipboard?.writeText(order.number).then(() => toast("success", "Raqam nusxalandi"), () => toast("error", "Nusxalab bo'lmadi"))} className={cn(softBtn, "size-11 max-md:hidden")}><Copy className="size-5" /></button></Card>

          <Card className="p-4 max-xl:order-3 md:p-5">
            <Title>Tarkibi <span className={cn("text-[16px] font-semibold", muted)}>({goods.length} ta)</span></Title>
            <div className="mt-2"><FirstTwo word="mahsulot" className="divide-y divide-[#EDE8F7]" button="bg-[#F1E8FF] text-[#5A0BCB] hover:bg-[#E6D7FF]">{goods.map((item, index) => <div key={index} className="flex items-center gap-3 py-3 md:gap-4"><Photo src={item.image || app.products.find((product) => product.name === item.name)?.image} size={64} /><span className="min-w-0 flex-1 leading-snug"><b className="block text-[17px] leading-tight">{item.name}</b>{item.meta ? <span className={cn("block text-[15px]", muted)}>{item.meta}</span> : null}<span className={cn("block whitespace-nowrap text-[15px] tabular-nums max-md:text-[14px]", muted)}>{item.price ? `${cash(item.price)} × ${item.qty}` : `${item.qty} dona`}</span></span><b className="whitespace-nowrap text-[17px] tabular-nums tracking-[-0.02em]">{item.price ? cash(item.price * item.qty) : isCall(order) ? "" : "Kelishiladi"}</b></div>)}</FirstTwo></div>
            {order.total ? <div className="mt-1 space-y-2 border-t border-[#EDE8F7] pt-3 text-[16px]"><p className="flex justify-between"><span className={muted}>{words.goods} jami</span><b className="tabular-nums">{cash(goods.reduce((sum, item) => sum + item.price * item.qty, 0))}</b></p>{extra.map((item) => <p key={item.name} className="flex justify-between"><span className={muted}>{item.name}</span><b className="tabular-nums">{item.price ? cash(item.price) : item.meta}</b></p>)}<p className="flex items-center justify-between rounded-[12px] bg-[#EDE2FF] px-4 py-3 text-[18px]"><b>Jami to&apos;lov</b><b className="text-[22px] font-black tabular-nums tracking-[-0.04em] text-[#5A0BCB]">{cash(order.total)}</b></p></div> : null}
          </Card>

          <div className="grid gap-4 max-xl:order-4 md:grid-cols-2">
            <Card className="p-4 md:p-5">
              <Title><span className="flex items-center gap-2.5"><UserRound className="size-6" />{words.person}</span></Title>
              <div className="mt-3 flex items-center gap-3"><Face name={order.customer} size={50} /><span className="min-w-0 leading-tight"><b className="block truncate text-[17.5px]">{order.customer}</b><span className={cn("text-[15.5px] tabular-nums", muted)}>{order.phone}</span></span></div>
              <div className="mt-3 flex flex-wrap items-center gap-2">{client ? <Pill>{client.count} ta {words.one.toLowerCase()}</Pill> : null}{client?.vip ? <Pill tone="amber">VIP</Pill> : null}</div>
              <div className="mt-4 grid grid-cols-2 gap-2.5"><a href={tel(order.phone)} className={cn(lineBtn, "h-12 text-[15.5px]")}><Phone className="size-5" />Qo&apos;ng&apos;iroq</a><a href={`https://t.me/+${order.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className={cn(softBtn, "h-12 text-[15.5px]")}><MessageSquare className="size-5" />Telegram</a></div>
            </Card>
            <Card className="p-4 md:p-5">
              <Title><span className="flex items-center gap-2.5"><MapPin className="size-6" />{words.service ? "Manzil" : "Yetkazish"}</span></Title>
              <div className="mt-3 space-y-3">{order.address ? <><p className={row}><MapPin className="mt-0.5 size-5 shrink-0" />{order.address}</p><a href={`https://yandex.uz/maps/?text=${encodeURIComponent(order.address)}`} target="_blank" rel="noreferrer" className={cn(lineBtn, "h-12 w-full text-[15.5px]")}><MapPin className="size-5" />Xaritada ko&apos;rish</a></> : <p className={cn(row, muted)}>{pickup && !words.service ? "O'zi olib ketadi." : "Manzil yozilmagan."}</p>}</div>
            </Card>
          </div>
        </div>

        <div className="contents xl:grid xl:gap-4">
          <Card className="p-4 max-xl:order-2 md:p-5">
            <Title>Holati</Title>
            {order.status === "bekor" ? <p className="mt-3 flex items-center gap-3 rounded-[12px] bg-[#FFE1E3] px-4 py-3 text-[16px] font-bold text-[#8F0D18]"><Ban className="size-5" />Bekor qilingan {whenText(stepAt("bekor"))}</p> : (
              <ol className="mt-4 grid grid-cols-4">{FLOW.map((status, index) => { const done = index <= at; const time = stepAt(status); return <li key={status} aria-current={index === at ? "step" : undefined} className="relative flex flex-col items-center text-center">{index ? <span className={cn("absolute right-1/2 top-[18px] h-[3px] w-full", index <= at ? "bg-[#6A11E8]" : "bg-[#DAD3EC]")} /> : null}<span className={cn("relative z-10 grid size-[39px] place-items-center rounded-full", done ? "bg-[#6A11E8] text-white" : "border-2 border-[#CFC6E6] bg-white text-[#8A83A8]")}>{done ? <Check className="size-5" strokeWidth={3} /> : <b className="text-[15px]">{index + 1}</b>}</span><span className={cn("mt-2 text-[14px] leading-tight", index === at ? "font-extrabold text-[#5A0BCB]" : "font-semibold")}>{words.status[status]}</span>{done && time ? <span className={cn("text-[13px]", muted)}>{whenText(time)}</span> : null}</li>; })}</ol>
            )}
            <div className="mt-5 grid gap-2.5 border-t border-[#EDE8F7] pt-4"><b className="text-[15.5px]">Holatni o&apos;zgartirish</b><div className="flex gap-2.5"><Pick label="Yangi holat" value={want} set={(value) => setWant(value as OrderStatus)} options={[...FLOW, "bekor" as const].map((status) => [status, words.status[status]] as const)} className="flex-1" /><button type="button" disabled={want === order.status} onClick={() => void change(want)} className={cn(mainBtn, "h-12 px-5 text-[15.5px]")}><Check className="size-5" strokeWidth={3} />Saqlash</button></div></div>
          </Card>
          {order.total ? (
            <Card className="p-4 max-xl:order-5 md:p-5">
              <Title side={<Pill tone={paid ? "green" : "amber"} className="!min-h-[32px]">{paid ? "To'langan" : "Kutilmoqda"}</Pill>}><span className="flex items-center gap-2.5"><CreditCard className="size-6" />To&apos;lov</span></Title>
              <dl className="mt-3 divide-y divide-[#EDE8F7] text-[16px]"><div className="flex items-center justify-between py-2.5"><dt className={muted}>Usuli</dt><dd className="flex items-center gap-2.5 font-bold"><PayLogo id={order.payment} size={26} />{PAY[order.payment]}</dd></div><div className="flex items-center justify-between py-2.5"><dt className={muted}>Pul olingan vaqt</dt><dd className="font-bold">{paid ? whenText(paid) : "Hali yo'q"}</dd></div></dl>
              <button type="button" onClick={() => app.setPaid(order.id, !paid)} className={cn(paid ? softBtn : lineBtn, "mt-2 h-12 w-full text-[15.5px]")}><Wallet className="size-5" />{paid ? "To'lanmagan deb belgilash" : "Pul oldim"}</button>
            </Card>
          ) : null}
          <Card className="p-4 max-xl:order-6 md:p-5">
            <Title><span className="flex items-center gap-2.5"><MessageSquare className="size-6" />Izoh</span></Title>
            {order.note ? <p className="mt-3 rounded-[12px] bg-[#F3F0FB] px-4 py-3 text-[16px] leading-snug"><span className={cn("block text-[14px] font-bold", muted)}>Mijoz yozgan</span>{order.note}</p> : null}
            <label className="mt-3 block"><span className={cn("mb-1.5 block text-[14.5px] font-bold", muted)}>O&apos;zingiz uchun (mijoz ko&apos;rmaydi)</span><textarea rows={2} maxLength={400} value={note ?? kept.notes[order.id] ?? ""} onChange={(event) => setNote(event.target.value)} onBlur={() => { if (note !== null && note !== (kept.notes[order.id] ?? "")) { app.setNote(order.id, note.trim()); toast("success", "Izoh saqlandi"); } }} placeholder="Masalan: soat 6 dan keyin qo'ng'iroq qilish" className={cn(box, "py-3")} /></label>
          </Card>
          {next ? <button type="button" onClick={() => setStop(true)} className="h-12 justify-self-center rounded-[12px] max-xl:order-7 px-5 text-[16px] font-bold text-[#B5121F] hover:bg-[#FFE1E3]">Bekor qilish</button> : null}
        </div>
      </div>
      {stop ? <Ask title={`№${order.number} bekor qilinsinmi?`} text={`${order.customer}, ${order.phone}. Avval mijozga aytib qo'ying.${kept.taken[order.id]?.length || order.taken?.length ? " Mahsulotlar omborga qaytadi." : ""}`} yes="Bekor qilish" act={() => { void app.move(order, "bekor"); setWant("bekor"); }} close={() => setStop(false)} /> : null}
    </>
  );
}

/* ------------------------------------------------------------ an order by phone or at the counter */

/** Number of an order kept only on this device: the site is not on the internet yet. */
const ownNumber = () => `D${String(Date.now()).slice(-5)}`;
type Row = { key: number; id: string; qty: number } & Choice;
function NewOrder({ app, close }: { app: ShopData; close: () => void }) {
  const { products, style, online, slug, sample, toast, clients } = app;
  const words = useWords();
  const rules = rulesOf(style);
  const goods = useMemo(() => withDeals(products, style.deals).filter((product) => product.active && !product.draft), [products, style.deals]);
  const [form, setForm] = useState({ customer: "", phone: "", address: "", note: "" });
  const [rows, setRows] = useState<Row[]>([]);
  const [zone, setZone] = useState("");
  const [pickup, setPickup] = useState(!rules.delivery || words.service);
  const [payment, setPayment] = useState<PaymentMethod>(rules.pay[0] ?? "naqd");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [serial, setSerial] = useState(1);
  const lines = rows.flatMap((row) => { const product = goods.find((one) => one.id === row.id); const cost = product && priceOf(product, row); return product && cost ? [{ row, product, ...cost }] : []; });
  const total = lines.reduce((sum, { row, price }) => sum + price * row.qty, 0);
  const bill = billOf(rules, total, pickup, null, zone);
  const patch = (key: number, change: Partial<Row>) => { setRows((old) => old.map((row) => (row.key === key ? { ...row, ...change } : row))); setError(""); };
  const put = (id: string) => { const product = goods.find((one) => one.id === id); if (!product) return; setRows((old) => [...old, { key: serial, id, qty: 1, portion: product.portions?.[0]?.name ?? sizesOf(product)[0], color: colorsOf(product)[0] }]); setSerial(serial + 1); setError(""); };
  const known = clients.find((one) => one.id === cleanPhone(form.phone));
  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    const phone = cleanPhone(form.phone);
    const customer = form.customer.trim() || known?.name || "";
    if (!lines.length) { setError(`${words.item} tanlang`); return; }
    if (!customer) { setError("Mijoz ismini yozing"); return; }
    if (!phone) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (!pickup && rules.zones.length && !zone) { setError("Hududni tanlang"); return; }
    if (sample) { setError("Avval namunani o'chiring: bu yerdagi buyurtmalar haqiqiy emas."); return; }
    if (online) {
      setBusy(true);
      const response = await fetch("/api/buyurtma", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, items: rows.map(({ id, qty, portion, color }) => ({ id, qty, portion, color })), customer, phone, address: form.address, note: form.note, pickup, zone, payment }) }).catch(() => null);
      setBusy(false);
      const answer = await response?.json().catch(() => null);
      if (!response?.ok) { setError(answer?.error === "items" ? "Mahsulotlar saytdagidan farq qilyapti. Avval \"Saytga chiqarish\" tugmasini bosing." : answer?.error === "min" ? `Yetkazish ${money(rules.min, style.currency)} dan boshlanadi.` : "Saqlanmadi. Internetni tekshirib, qayta bosing."); return; }
      reloadOrders();
      toast("success", `№${answer?.number} qo'shildi`);
    } else {
      const number = ownNumber();
      app.addOrder({ id: app.newId("o"), number, customer, phone: showPhone(phone), address: pickup ? "" : [zone, form.address.trim()].filter(Boolean).join(", "), note: form.note.trim(), payment, status: "yangi", time: "", at: new Date().toISOString(), total: bill.total, items: [...lines.map(({ row, product, price, meta }) => ({ name: product.name, qty: row.qty, price, image: product.image, meta })), ...bill.extra] });
      toast("success", `№${number} qo'shildi`);
    }
    close();
  };
  return (
    <Sheet title={`Yangi ${words.one.toLowerCase()}`} close={close} wide>
      <form onSubmit={send} className="grid gap-4">
        <Field label={words.goods} must><Pick label={`${words.item} qo'shish`} value="" set={put} options={[["", `${words.item} tanlang`], ...goods.map((product) => [product.id, `${product.name}${product.price ? `, ${money(product.salePrice || product.price, style.currency)}` : ""}`] as const)]} /></Field>
        {lines.length ? <ul className="divide-y divide-[#EDE8F7] rounded-[14px] border border-[#E5DFF4] px-3">{lines.map(({ row, product, price }) => <li key={row.key} className="flex flex-wrap items-center gap-3 py-3"><Photo src={product.image} size={50} /><span className="min-w-[130px] flex-1 leading-tight"><b className="block">{product.name}</b><span className={cn("text-[15px] tabular-nums", muted)}>{price ? money(price * row.qty, style.currency) : "Narxi kelishiladi"}</span></span>{(product.portions?.length ? product.portions.map((one) => one.name) : sizesOf(product)).length ? <Pick label="O'lcham" value={row.portion ?? ""} set={(portion) => patch(row.key, { portion })} options={(product.portions?.length ? product.portions.map((one) => one.name) : sizesOf(product)).map((one) => [one, one] as const)} className="w-[110px]" /> : null}{colorsOf(product).length ? <Pick label="Rang" value={row.color ?? ""} set={(color) => patch(row.key, { color })} options={colorsOf(product).map((one) => [one, one] as const)} className="w-[120px]" /> : null}<span className="flex items-center rounded-[12px] border border-[#D3CBE8]"><button type="button" aria-label="Kamaytirish" onClick={() => (row.qty > 1 ? patch(row.key, { qty: row.qty - 1 }) : setRows(rows.filter((one) => one.key !== row.key)))} className="grid size-11 place-items-center">{row.qty > 1 ? <Minus className="size-5" /> : <X className="size-5" />}</button><b className="min-w-6 text-center tabular-nums">{row.qty}</b><button type="button" aria-label="Ko'paytirish" onClick={() => patch(row.key, { qty: Math.min(99, row.qty + 1) })} className="grid size-11 place-items-center"><Plus className="size-5" /></button></span></li>)}</ul> : null}
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Telefon" must><input {...phoneField(form.phone, (phone) => { setForm((old) => ({ ...old, phone })); setError(""); })} className={cn(box, "h-12")} /></Field>
          <Field label="Ismi" must><input value={form.customer} placeholder={known?.name ?? ""} onChange={(event) => { setForm({ ...form, customer: event.target.value }); setError(""); }} className={cn(box, "h-12")} /></Field>
        </div>
        {!words.service && rules.delivery ? <div role="group" aria-label="Olish usuli" className="grid grid-cols-2 gap-2.5">{([[false, "Yetkazib beramiz"], [true, "O'zi oladi"]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={pickup === value} onClick={() => setPickup(value)} className={cn(pickup === value ? "border-2 border-[#6A11E8] bg-[#F6F0FF]" : "border border-[#D3CBE8]", "h-12 rounded-[12px] text-[16px] font-bold")}>{label}</button>)}</div> : null}
        {pickup ? null : <div className="grid gap-4 md:grid-cols-2">{rules.zones.length ? <Field label="Hudud" must><Pick label="Hudud" value={zone} set={setZone} options={[["", "Tanlang"], ...rules.zones.map((one) => [one, one] as const)]} /></Field> : null}<Field label="Manzil"><input value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} className={cn(box, "h-12")} /></Field></div>}
        <div className="grid gap-4 md:grid-cols-2"><Field label="To'lov"><Pick label="To'lov" value={payment} set={(value) => setPayment(value as PaymentMethod)} options={rules.pay.map((one) => [one, PAY[one]] as const)} /></Field><Field label="Izoh"><input value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} className={cn(box, "h-12")} /></Field></div>
        {error ? <p role="alert" className="rounded-[12px] bg-[#FFE1E3] px-4 py-3 text-[15.5px] font-semibold text-[#8F0D18]">{error}</p> : null}
        <div className="flex items-center justify-between gap-4 border-t border-[#EDE8F7] pt-4"><span><span className={cn("block text-[15px]", muted)}>Jami{bill.ride ? `, yetkazish ${money(bill.ride, style.currency)}` : ""}</span><b className="text-[23px] font-black tabular-nums tracking-[-0.04em]">{money(bill.total, style.currency)}</b></span><button type="submit" disabled={busy} className={cn(mainBtn, "h-[52px] px-7 text-[16.5px]")}>{busy ? "Saqlanmoqda..." : "Saqlash"}</button></div>
      </form>
    </Sheet>
  );
}
