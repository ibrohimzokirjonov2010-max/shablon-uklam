"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CalendarDays, ChevronRight, Coins, Crown, Download, MapPin, MessageSquare, Pencil, Phone, ReceiptText, RefreshCw, ShoppingCart, Trash2, UserPlus, Users } from "lucide-react";
import { Ask, Card, Empty, Face, Field, Find, Head, Pages, Photo, Pick, Pill, STATUS_TONE, Sheet, Stat, Stats, Switch, Title, box, card, lineBtn, mainBtn, muted, softBtn } from "./shop-kit";
import { cn } from "@/lib/cn";
import { dishesOf } from "@/lib/checkout";
import { downloadTable } from "@/lib/device";
import { money } from "@/lib/format";
import { useWords } from "@/lib/own";
import { cleanPhone, phoneField } from "@/lib/phone";
import { DAY, useShopData, whenText, type Client, type ShopData } from "@/lib/shop-panel";

const SIZE = 10;
const regular = (one: Client) => one.count > 1;
const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

function Marks({ one }: { one: Client }) {
  return <span className="flex flex-wrap gap-1.5">{one.vip ? <Pill tone="amber"><Crown className="size-4" />VIP</Pill> : null}{regular(one) ? <Pill tone="green"><RefreshCw className="size-3.5" />Doimiy</Pill> : one.vip ? null : one.count ? <Pill tone="blue">Yangi</Pill> : <Pill tone="gray">Xarid qilmagan</Pill>}</span>;
}

export function ShopPeople() {
  const app = useShopData();
  const { clients, style } = app;
  const words = useWords();
  const params = useSearchParams();
  const router = useRouter();
  const [text, setText] = useState("");
  const [kind, setKind] = useState("");
  const [order, setOrder] = useState("oxirgi");
  const [page, setPage] = useState(1);
  const [edit, setEdit] = useState<Client | "yangi" | null>(null);
  const [now] = useState(() => Date.now());
  const active = (one: Client) => Boolean(one.last) && now - Date.parse(one.last) < 60 * DAY;
  const key = text.trim().toLowerCase();
  const digits = key.replace(/\D/g, "");
  const shown = clients.filter((one) => (!kind || (kind === "faol" ? active(one) : kind === "doimiy" ? regular(one) : kind === "vip" ? one.vip : one.count === 1)) && (!key || one.name.toLowerCase().includes(key) || (digits.length > 2 && one.phone.replace(/\D/g, "").includes(digits))))
    .sort((a, b) => (order === "summa" ? b.sum - a.sum : order === "soni" ? b.count - a.count : 0));
  const at = Math.min(page, Math.max(1, Math.ceil(shown.length / SIZE)));
  const rows = shown.slice((at - 1) * SIZE, at * SIZE);
  const id = params.get("tel");
  const open = id ? clients.find((one) => one.id === id) : undefined;
  const go = (one?: Client) => router.replace(one ? `/kabinet/mijozlar?tel=${encodeURIComponent(one.id)}` : "/kabinet/mijozlar", { scroll: false });
  const reset = (set: (value: string) => void) => (value: string) => { set(value); setPage(1); };
  const pick = (next: string) => reset(setKind)(kind === next ? "" : next);
  const save = () => downloadTable("mijozlar.csv", [["Ism", "Telefon", words.list, "Jami xarid", "Oxirgi xarid", "VIP", "Manzil", "Eslatma"], ...shown.map((one) => [one.name, one.phone, one.count, one.sum, whenText(one.last), one.vip ? "Ha" : "", one.address, one.note])]);
  return (
    <>
      <Head title={words.people}>
        <button type="button" disabled={!shown.length} onClick={save} className={cn(lineBtn, "h-[48px] px-5 text-[15.5px]")}><Download className="size-5" /><span className="max-md:sr-only">Excel</span></button>
        <button type="button" onClick={() => setEdit("yangi")} className={cn(mainBtn, "h-[48px] px-5 text-[15.5px]")}><UserPlus className="size-5" /><span>{words.person}<span className="max-md:hidden"> qo&apos;shish</span></span></button>
      </Head>
      <Stats>
        <Stat icon={Users} label={`Jami ${words.people.toLowerCase()}`} value={clients.length} on={!kind} onClick={() => reset(setKind)("")} />
        <Stat icon={ShoppingCart} tone="green" label="Faol, 60 kunda" value={clients.filter(active).length} on={kind === "faol"} onClick={() => pick("faol")} />
        <Stat icon={RefreshCw} tone="blue" label="Doimiy (2+ xarid)" value={clients.filter(regular).length} on={kind === "doimiy"} onClick={() => pick("doimiy")} />
        <Stat icon={Crown} tone="amber" label="VIP" value={clients.filter((one) => one.vip).length} on={kind === "vip"} onClick={() => pick("vip")} />
      </Stats>
      <div className={cn("grid grid-cols-[minmax(0,1fr)] items-start gap-4", open && "xl:grid-cols-[minmax(0,1fr)_430px]")}>
        <Card className="max-md:!border-0 max-md:!bg-transparent max-md:!shadow-none">
          <div className="grid grid-cols-2 gap-2.5 pb-3 md:flex md:p-4"><Find value={text} set={reset(setText)} hint="Ism yoki telefon" className="col-span-2 md:flex-1" /><Pick label="Mijoz turi" icon={Users} value={kind} set={reset(setKind)} options={[["", "Hammasi"], ["faol", "Faol"], ["doimiy", "Doimiy"], ["vip", "VIP"], ["yangi", "Yangi"]]} className="md:w-[165px]" /><Pick label="Tartib" value={order} set={reset(setOrder)} options={[["oxirgi", "Oxirgi xarid"], ["summa", "Ko'p xarid"], ["soni", "Ko'p buyurtma"]]} className="md:w-[165px]" /></div>
          {rows.length ? (
            <>
              <table className="hidden w-full text-left text-[15.5px] xl:table">
                <thead><tr className="bg-[#F3F0FB] text-[14.5px] font-bold text-[#3B3463] [&>th]:h-[44px] [&>th]:px-3"><th className="!pl-5">{words.person}</th><th className={open ? "xl:hidden" : ""}>Telefon</th><th>Soni</th><th>Jami xarid</th><th>Turi</th><th className={cn("!pr-5", open && "xl:hidden")}>Oxirgi xarid</th></tr></thead>
                <tbody>{rows.map((one) => <tr key={one.id} onClick={() => go(one)} className={cn("cursor-pointer border-t border-[#EDE8F7] [&>td]:px-3 [&>td]:py-2.5", open?.id === one.id ? "bg-[#EDE2FF]" : "hover:bg-[#FBF8FF]")}><td className="!pl-5"><span className="flex items-center gap-3"><Face name={one.name} size={42} /><span className="min-w-0 leading-tight"><button type="button" onClick={(event) => { event.stopPropagation(); go(one); }} className="block max-w-[210px] truncate text-left text-[16px] font-bold hover:underline">{one.name}</button>{open ? <span className={cn("hidden text-[14px] tabular-nums xl:block", muted)}>{one.phone}</span> : null}</span></span></td><td className={cn("whitespace-nowrap tabular-nums", open && "xl:hidden")}>{one.phone}</td><td className="whitespace-nowrap">{one.count} ta</td><td className="whitespace-nowrap font-bold tabular-nums">{money(one.sum, style.currency)}</td><td><Marks one={one} /></td><td className={cn("!pr-5 whitespace-nowrap", muted, open && "xl:hidden")}>{whenText(one.last) || "—"}</td></tr>)}</tbody>
              </table>
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2 md:p-4 md:pt-0 xl:hidden">{rows.map((one) => <li key={one.id}><button type="button" onClick={() => go(one)} className={cn(card, "flex w-full items-center gap-3 p-3 text-left")}><Face name={one.name} size={54} /><span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[17px]">{one.name}</b><span className={cn("mt-0.5 block text-[15px] tabular-nums", muted)}>{one.phone}</span><span className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><Marks one={one} /><span className="whitespace-nowrap text-[15px] tabular-nums"><span className={muted}>{one.count} ta, </span><b>{money(one.sum, style.currency)}</b></span></span></span><ChevronRight className="size-5 shrink-0" /></button></li>)}</ul>
              <div className="border-[#EDE8F7] md:border-t"><Pages page={at} set={setPage} total={shown.length} size={SIZE} word={words.person.toLowerCase()} /></div>
            </>
          ) : <Empty icon={Users} title={clients.length ? "Hech kim topilmadi" : `Hali ${words.person.toLowerCase()} yo'q`} text={clients.length ? "Boshqa so'z yozing yoki filtrni olib tashlang." : words.crm.empty} />}
        </Card>
        {open ? <Card className="sticky top-[88px] max-h-[calc(100vh/var(--ui)-110px)] overflow-y-auto p-5 max-xl:hidden"><Title side={<button type="button" onClick={() => go()} className="min-h-11 rounded-[10px] px-3 text-[15px] font-bold text-[#5A0BCB] hover:bg-[#F6F0FF]">Yopish</button>}>{words.person} kartasi</Title><Profile key={open.id} app={app} one={open} edit={() => setEdit(open)} /></Card> : null}
      </div>
      {open ? <div className="xl:hidden"><Sheet title={`${words.person} kartasi`} close={() => go()} wide><Profile key={open.id} app={app} one={open} edit={() => setEdit(open)} /></Sheet></div> : null}
      {edit ? <Form app={app} old={edit === "yangi" ? undefined : edit} close={() => setEdit(null)} /> : null}
    </>
  );
}

function Profile({ app, one, edit }: { app: ShopData; one: Client; edit: () => void }) {
  const { style, products } = app;
  const words = useWords();
  const paid = one.list.filter((order) => order.status !== "bekor" && order.total);
  const facts = [[ShoppingCart, words.list, `${one.count} ta`], [Coins, "Jami xarid", money(one.sum, style.currency)], [CalendarDays, "Oxirgi xarid", whenText(one.last) || "—"], [ReceiptText, "O'rtacha chek", paid.length ? money(Math.round(one.sum / paid.length), style.currency) : "—"]] as const;
  return (
    <div className="mt-1">
      <div className="flex items-center gap-4"><Face name={one.name} size={72} /><div className="min-w-0 flex-1"><b className="block truncate text-[21px] font-extrabold tracking-[-0.03em]">{one.name}</b><span className={cn("mb-1.5 block text-[16px] tabular-nums", muted)}>{one.phone}</span><Marks one={one} /></div></div>
      <div className="mt-4 grid grid-cols-3 gap-2"><a href={tel(one.phone)} className={cn(lineBtn, "h-12 px-2 text-[15px]")}><Phone className="size-5" />Qo&apos;ng&apos;iroq</a><a href={`https://t.me/+${one.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className={cn(softBtn, "h-12 px-2 text-[15px]")}><MessageSquare className="size-5" />Telegram</a><button type="button" onClick={edit} className={cn(softBtn, "h-12 px-2 text-[15px]")}><Pencil className="size-5" />Tahrirlash</button></div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">{facts.map(([Icon, label, value]) => <div key={label} className="rounded-[14px] border border-[#E5DFF4] p-3"><span className={cn("flex items-center gap-2 text-[14.5px]", muted)}><Icon className="size-[18px] text-[#5A0BCB]" />{label}</span><b className="mt-1 block text-[17px] font-extrabold tabular-nums tracking-[-0.03em]">{value}</b></div>)}</div>
      {one.address ? <p className="mt-3 flex gap-2.5 text-[16px]"><MapPin className="mt-0.5 size-5 shrink-0 text-[#5A0BCB]" />{one.address}</p> : null}
      <div className="mt-4 rounded-[14px] bg-[#F3F0FB] p-3.5"><b className={cn("text-[14.5px]", muted)}>Eslatma</b><p className="text-[16px] leading-snug">{one.note || `Hali yozilmagan. ${words.crm.hint}`}</p></div>
      <h3 className="mt-5 text-[17px] font-extrabold">{words.list} tarixi <span className={cn("font-semibold", muted)}>({one.list.length} ta)</span></h3>
      {one.list.length ? <ul className="divide-y divide-[#EDE8F7]">{one.list.slice(0, 20).map((order) => { const first = dishesOf(order)[0]; return <li key={order.id}><Link href={`/kabinet/buyurtmalar?id=${order.id}`} className="flex items-center gap-3 py-2.5"><Photo src={first?.image || products.find((product) => product.name === first?.name)?.image} size={50} /><span className="min-w-0 flex-1 leading-tight"><b className="block text-[16px]">№{order.number}</b><span className={cn("text-[14px]", muted)}>{whenText(order.at)}</span></span><span className="flex flex-col items-end gap-1"><b className="whitespace-nowrap text-[15.5px] tabular-nums">{order.total ? money(order.total, style.currency) : ""}</b><Pill tone={STATUS_TONE[order.status]}>{words.status[order.status]}</Pill></span></Link></li>; })}</ul> : <p className={cn("py-3 text-[15.5px]", muted)}>Hali xarid qilmagan.</p>}
    </div>
  );
}

function Form({ app, old, close }: { app: ShopData; old?: Client; close: () => void }) {
  const words = useWords();
  const [form, setForm] = useState({ name: old?.name ?? "", phone: old?.phone ?? "", address: old?.address ?? "", note: old?.note ?? "", vip: old?.vip ?? false, birthday: old?.birthday ?? "" });
  const [error, setError] = useState("");
  const [drop, setDrop] = useState(false);
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim()) { setError("Ismini yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (!old && app.clients.some((one) => one.id === cleanPhone(form.phone))) { setError("Bu raqam ro'yxatda bor"); return; }
    app.saveGuest({ name: form.name.trim(), phone: form.phone, address: form.address.trim(), note: form.note.trim(), birthday: form.birthday, level: form.vip ? "vip" : "oddiy" });
    app.toast("success", old ? "Saqlandi" : `${form.name.trim()} qo'shildi`);
    close();
  };
  const set = (key: "name" | "address" | "note" | "birthday") => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setForm({ ...form, [key]: event.target.value }); setError(""); };
  if (drop && old) return <Ask title={`${old.name} o'chirilsinmi?`} text={old.list.length ? "Siz yozgan ism, eslatma va VIP belgisi o'chadi. Buyurtmalari qoladi, shuning uchun ro'yxatda ko'rinaveradi." : "Mijoz ro'yxatdan o'chadi."} yes="O'chirish" act={() => { app.dropGuest(old.id); app.toast("success", "O'chirildi"); }} close={close} />;
  return (
    <Sheet title={old ? "Tahrirlash" : `${words.person} qo'shish`} close={close}>
      <form onSubmit={save} className="grid gap-4">
        <Field label="Ismi" must><input value={form.name} maxLength={80} onChange={set("name")} className={cn(box, "h-12")} /></Field>
        <Field label="Telefon" must><input disabled={Boolean(old)} {...phoneField(form.phone, (phone) => { setForm((now) => ({ ...now, phone })); setError(""); })} className={cn(box, "h-12 disabled:bg-[#F3F0FB]")} /></Field>
        <Field label="Manzil"><input value={form.address} onChange={set("address")} className={cn(box, "h-12")} /></Field>
        <Field label="Tug'ilgan kuni" note="ixtiyoriy"><input type="date" value={form.birthday} onChange={set("birthday")} className={cn(box, "h-12")} /></Field>
        <Field label="Eslatma"><textarea rows={3} maxLength={400} value={form.note} onChange={set("note")} placeholder={words.crm.hint} className={cn(box, "py-3")} /></Field>
        <div className="flex items-center justify-between gap-3 rounded-[14px] border border-[#E5DFF4] p-3"><span className="flex items-center gap-3 text-[16px] font-bold"><Crown className="size-6 text-[#C46A00]" />VIP mijoz</span><Switch on={form.vip} set={(vip) => setForm({ ...form, vip })} label="VIP mijoz" /></div>
        {error ? <p role="alert" className="text-[15.5px] font-semibold text-[#B5121F]">{error}</p> : null}
        <div className="flex gap-2.5">{old?.typed ? <button type="button" aria-label="O'chirish" onClick={() => setDrop(true)} className="grid size-[52px] shrink-0 place-items-center rounded-[12px] border border-[#FFC9CD] bg-[#FFF2F3] text-[#C4131F]"><Trash2 className="size-5" /></button> : null}<button type="submit" className={cn(mainBtn, "h-[52px] flex-1 text-[17px]")}>Saqlash</button></div>
      </form>
    </Sheet>
  );
}
