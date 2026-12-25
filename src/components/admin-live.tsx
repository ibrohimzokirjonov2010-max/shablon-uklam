"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Download, ExternalLink, Phone, RefreshCw, Search, Send } from "lucide-react";
import { AdminShell, Card, Pill } from "./admin-kit";
import { cn } from "@/lib/cn";
import { downloadTable } from "@/lib/device";
import { showPhone } from "@/lib/phone";
import { NICHES } from "@/lib/wizard";

/** The team's panel. Every figure comes from the database; nothing here is made up. */
type Raw = { id: string; number: number; name: string; phone: string | null; google_sub: string | null; niche: string; business: string; step: string; created_at: string; last_seen: string; account: { email: string; name: string } | null };
type Site = { id: string; slug: string; name: string; niche: string; published: boolean; person_id: string | null; owner_google: string | null; created_at: string; updated_at: string; products: number; orders: number; total: number; last_order: string | null };
type Event = { id: number; person_id: string | null; site_id: string | null; kind: string; text: string; created_at: string };
type Order = { id: string; number: number; site_id: string; total: number; status: string; payment: string; created_at: string };
type Data = { overview: { people: number; people_today: number; active: number; sites: number; orders: number; orders_today: number; total: number; tickets: number }; people: Raw[]; sites: Site[]; events: Event[]; orders: Order[] };
type Person = Raw & { ids: string[]; sites: Site[]; email: string };

const som = (value: number) => `${Number(value).toLocaleString("ru-RU").replace(/[\u00a0\u202f]/g, " ")} so'm`;
const two = (value: number) => String(value).padStart(2, "0");
const clock = (date: Date) => `${two(date.getHours())}:${two(date.getMinutes())}`;
const day = (date: Date) => `${two(date.getDate())}.${two(date.getMonth() + 1)}`;
const when = (iso: string) => { const date = new Date(iso); return date.toDateString() === new Date().toDateString() ? `Bugun, ${clock(date)}` : `${day(date)}, ${clock(date)}`; };
const full = (iso: string) => { const date = new Date(iso); return `${day(date)}.${date.getFullYear()} ${clock(date)}`; };
const CATS: Record<string, string> = { kafe: "Fast-food", klinika: "Klinika", kiyim: "Kiyim va poyabzal", atir: "Atir", salon: "Salon", boshqa: "Boshqa" };
const nicheName = (id: string) => NICHES.find((one) => one.id === id)?.title ?? CATS[id] ?? "";
const nameOf = (one: Raw) => one.name || one.account?.name || one.business || `Mehmon ${one.number}`;
const STATUS: Record<string, [string, "blue" | "green" | "orange" | "gray" | "red"]> = { yangi: ["Yangi", "blue"], jarayonda: ["Tasdiqlangan", "orange"], tayyor: ["Tayyor", "orange"], yolda: ["Yo'lda", "orange"], yakunlangan: ["Yakunlangan", "green"], bekor: ["Bekor qilingan", "red"] };
const SAID: Record<string, string> = { royxat: "Ro'yxatdan o'tdi", google: "Google hisobini uladi", kirdi: "Panelga kirdi", ulandi: "Dastur uladi", uzildi: "Dasturni uzdi", yonalish: "Yo'nalish tanladi", nom: "Biznes nomini yozdi", sayt: "Sayt yaratdi", chiqdi: "Saytni internetga chiqardi", yangiladi: "Saytni yangiladi", mahsulot: "Mahsulot qo'shdi", narx: "Narxni o'zgartirdi", ochirdi: "Mahsulotni o'chirdi", aksiya: "Aksiya yoki promokodni o'zgartirdi", dizayn: "Dizayn yoki matnni o'zgartirdi", daftar: "Panelda yozuv saqladi", holat: "Buyurtma holatini o'zgartirdi", buyurtma: "Yangi buyurtma keldi", tolov: "Tarif uchun to'ladi" };
const saidText = (event: Event) => (event.kind === "holat" ? event.text.replace(/: (\w+)$/, (_, status: string) => `, ${(STATUS[status]?.[0] ?? status).toLowerCase()}`) : event.text);

const LEVELS = ["Boshlagan", "Sayt yaratgan", "Internetga chiqargan", "Buyurtma olgan"] as const;
const levelOf = (one: Person) => (one.sites.some((site) => site.orders) ? 3 : one.sites.some((site) => site.published) ? 2 : one.step === "tayyor" || one.sites.length ? 1 : 0);
const TONE = ["gray", "orange", "blue", "green"] as const;

function useData() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => fetch("/admin/api/royxat").then(async (response) => {
    if (response.ok) { setData((await response.json()) as Data); setError(""); }
    else setError(response.status === 503 ? "Baza ulanmagan." : "Ma'lumot o'qilmadi. Bazada yangi jadvallar yaratilganini tekshiring.");
  }).catch(() => setError("Internet yo'q. Qayta urinib ko'ring.")), []);
  useEffect(() => {
    const first = window.setTimeout(load, 0);
    const timer = window.setInterval(() => { if (!document.hidden) void load(); }, 30_000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, [load]);
  // Bitta Google hisobi bilan telefonda ham, kompyuterda ham kirgan egasi bir kishi bo'lib ko'rinadi.
  const people = useMemo(() => {
    const map = new Map<string, Person>();
    for (const one of data?.people ?? []) {
      const key = one.google_sub ?? one.id;
      const old = map.get(key);
      if (!old) { map.set(key, { ...one, ids: [one.id], sites: [], email: one.account?.email ?? "" }); continue; }
      old.ids.push(one.id);
      const [late, early] = old.last_seen > one.last_seen ? [old, one] : [one, old];
      Object.assign(old, { name: late.name || early.name, phone: late.phone ?? early.phone, business: late.business || early.business, niche: late.niche || early.niche, step: late.step || early.step, last_seen: late.last_seen, created_at: old.created_at < one.created_at ? old.created_at : one.created_at });
    }
    for (const one of map.values()) one.sites = (data?.sites ?? []).filter((site) => (site.person_id && one.ids.includes(site.person_id)) || (site.owner_google && site.owner_google === one.google_sub));
    return [...map.values()];
  }, [data]);
  return { data, people, error, load };
}

const line = "flex h-11 items-center justify-center gap-2 rounded-[12px] border border-[#DCD3EE] bg-white px-4 text-[15.5px] font-semibold hover:bg-[#F6F1FE]";
const muted = "text-[#5F5890]";

function Frame({ title, error, load, side, wait, children }: { title: string; error: string; load: () => void; side?: ReactNode; wait: boolean; children: ReactNode }) {
  return (
    <AdminShell title={title} side={<div className="flex gap-2">{side}<button type="button" aria-label="Yangilash" onClick={load} className={cn(line, "w-11 !px-0")}><RefreshCw className="size-5" /></button></div>}>
      {error ? <p role="alert" className="mb-4 rounded-[14px] bg-[#FDE6E8] px-4 py-3 font-medium text-[#8F1220]">{error}</p> : null}
      {wait ? (error ? null : <p className={cn("py-20 text-center", muted)}>O&apos;qilmoqda...</p>) : children}
    </AdminShell>
  );
}
const Find = ({ value, set, hint }: { value: string; set: (value: string) => void; hint: string }) => <label className="relative block min-w-0 flex-1"><Search className={cn("absolute left-3.5 top-3 size-5", muted)} /><input aria-label="Qidirish" value={value} onChange={(event) => set(event.target.value)} placeholder={hint} className="h-11 w-full rounded-[12px] border border-[#DCD3EE] bg-white pl-11 pr-3 text-[16px] outline-none focus:border-[#6A11E8]" /></label>;
const Tabs = ({ list, at, set }: { list: string[]; at: number; set: (value: number) => void }) => <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-0.5 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">{list.map((text, index) => <button key={text} type="button" aria-pressed={at === index} onClick={() => set(index)} className={cn("h-11 shrink-0 rounded-full px-4 text-[15px] font-semibold", at === index ? "bg-[#6A11E8] text-white" : "border border-[#DCD3EE] bg-white")}>{text}</button>)}</div>;
const None = ({ children }: { children: ReactNode }) => <p className={cn("px-5 py-14 text-center", muted)}>{children}</p>;
const has = (text: string, find: string) => text.toLowerCase().includes(find.trim().toLowerCase());

function Feed({ events, people, sites, named = true }: { events: Event[]; people: Person[]; sites: Site[]; named?: boolean }) {
  return (
    <ul className="divide-y divide-[#F0EBF8]">{events.map((event) => {
      const site = sites.find((one) => one.id === event.site_id);
      const who = people.find((one) => (event.person_id ? one.ids.includes(event.person_id) : site ? one.sites.includes(site) : false));
      const text = saidText(event);
      return (
        <li key={event.id} className="flex items-start gap-3 px-5 py-3.5">
          <span aria-hidden className={cn("mt-2 size-2.5 shrink-0 rounded-full", ["buyurtma", "chiqdi", "tolov"].includes(event.kind) ? "bg-[#16A34A]" : ["royxat", "google", "sayt"].includes(event.kind) ? "bg-[#6A11E8]" : "bg-[#C9BFE2]")} />
          <span className="min-w-0 flex-1 leading-snug"><span className="font-semibold">{SAID[event.kind] ?? event.kind}</span>{text ? <span className="break-words">: {text}</span> : null}{named ? <span className={cn("block text-[14.5px]", muted)}>{[who ? nameOf(who) : "", site?.name].filter((one, index, all) => one && all.indexOf(one) === index).join(", ") || "Noma'lum"}</span> : null}</span>
          <time dateTime={event.created_at} className={cn("shrink-0 text-[14px]", muted)}>{when(event.created_at)}</time>
        </li>
      );
    })}</ul>
  );
}

export function AdminHome() {
  const { data, people, error, load } = useData();
  const o = data?.overview;
  const [now] = useState(() => Date.now());
  const days = useMemo(() => Array.from({ length: 14 }, (_, index) => { const date = new Date(now - (13 - index) * 86_400_000); return { date, count: people.filter((one) => new Date(one.created_at).toDateString() === date.toDateString()).length }; }), [people, now]);
  const top = Math.max(1, ...days.map((one) => one.count));
  const steps = LEVELS.map((label, index) => ({ label, count: people.filter((one) => levelOf(one) >= index).length }));
  return (
    <Frame title="Umumiy" error={error} load={load} wait={!data}>
      {o ? <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {([["Egalar", o.people, `Bugun: ${o.people_today}`], ["Ishlab turgan saytlar", o.sites, `7 kunda faol egalar: ${o.active}`], ["Buyurtmalar", o.orders, `Bugun: ${o.orders_today}`], ["Buyurtmalar summasi", som(o.total), "Bekor qilinganlarsiz"]] as const).map(([label, value, hint]) => (
            <Card key={label} className="p-4 lg:p-5"><p className={cn("text-[15px] font-medium leading-tight", muted)}>{label}</p><p className={cn("mt-2 font-extrabold tabular-nums tracking-[-0.03em]", typeof value === "string" ? "text-[21px] lg:text-[26px]" : "text-[30px]")}>{value}</p><p className={cn("mt-1 text-[14.5px] leading-snug", muted)}>{hint}</p></Card>
          ))}
        </div>
        {o.tickets ? <Link href="/admin/murojaatlar" className="flex min-h-12 items-center justify-between rounded-[14px] bg-[#FFF0DB] px-5 py-3 font-semibold text-[#7A4100]">{o.tickets} ta savol javob kutmoqda<span className="underline underline-offset-4">Ochish</span></Link> : null}
        <div className="grid items-start gap-4 xl:grid-cols-2">
          <Card className="p-5">
            <h2 className="text-[19px] font-bold">Yangi egalar, 14 kun</h2>
            <div className="mt-5 flex h-[170px] items-end gap-1.5" role="img" aria-label={days.map((one) => `${day(one.date)}: ${one.count}`).join(", ")}>
              {days.map((one, index) => <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"><span className="text-[13.5px] font-semibold tabular-nums">{one.count || ""}</span><span className={cn("w-full max-w-[34px] rounded-t-[6px]", one.count ? "bg-[#6A11E8]" : "bg-[#E9E2F6]")} style={{ height: one.count ? `${(one.count / top) * 72}%` : 4 }} /><span className={cn("text-[13px] tabular-nums", muted, index % 2 === 0 && "max-sm:invisible")}>{one.date.getDate()}</span></div>)}
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="text-[19px] font-bold">Egalar qayergacha yetdi</h2>
            <ul className="mt-5 grid gap-4">{steps.map((one) => <li key={one.label}><span className="flex justify-between gap-3 text-[15.5px] font-medium"><span>{one.label}</span><b className="tabular-nums">{one.count}</b></span><span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-[#EFEAF8]"><span className="block h-full rounded-full bg-[#6A11E8]" style={{ width: `${people.length ? (one.count / people.length) * 100 : 0}%` }} /></span></li>)}</ul>
          </Card>
        </div>
        <Card><div className="flex items-center justify-between px-5 pb-2 pt-5"><h2 className="text-[19px] font-bold">Oxirgi amallar</h2><Link href="/admin/harakatlar" className="inline-flex min-h-11 items-center font-semibold text-[#5A0BCB] hover:underline">Hammasi</Link></div>{data.events.length ? <Feed events={data.events.slice(0, 8)} people={people} sites={data.sites} /> : <None>Hali amal yo&apos;q. Egalar ishlay boshlasa, shu yerda ko&apos;rinadi.</None>}</Card>
      </div> : null}
    </Frame>
  );
}

export function AdminPeople() {
  const { data, people, error, load } = useData();
  const [find, setFind] = useState("");
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState("");
  const [events, setEvents] = useState<{ id: string; list: Event[] | null }>({ id: "", list: null });
  const shown = people.filter((one) => (tab === 0 || levelOf(one) === tab - 1) && has([nameOf(one), one.business, one.phone, showPhone(one.phone ?? ""), one.email].join(" "), find));
  const one = people.find((item) => item.id === open);
  const ids = one?.ids.join(",") ?? "";
  const seen = data?.events[0]?.id;
  useEffect(() => {
    if (!ids) return;
    let alive = true;
    fetch(`/admin/api/royxat?odam=${ids}`).then((response) => (response.ok ? response.json() : null)).catch(() => null).then((answer) => { if (alive) setEvents({ id: ids, list: answer?.events ?? null }); });
    return () => { alive = false; };
  }, [ids, seen]);
  const save = () => downloadTable("egalar.csv", [["Ism", "Telefon", "Email", "Biznes", "Yo'nalish", "Bosqich", "Saytlar", "Ro'yxatdan o'tgan", "Oxirgi kirgan"], ...shown.map((item) => [nameOf(item), item.phone ?? "", item.email, item.business, nicheName(item.niche), LEVELS[levelOf(item)], item.sites.map((site) => site.slug).join(", "), full(item.created_at), full(item.last_seen)])]);
  const card = one ? (
    <Card className="overflow-hidden">
      <div className="p-5">
        <button type="button" onClick={() => setOpen("")} className="mb-3 inline-flex min-h-11 items-center font-semibold text-[#5A0BCB] xl:hidden">Ro&apos;yxatga qaytish</button>
        <h2 className="break-words text-[23px] font-extrabold tracking-[-0.03em]">{nameOf(one)}</h2>
        <div className="mt-2"><Pill tone={TONE[levelOf(one)]}>{LEVELS[levelOf(one)]}</Pill></div>
        {one.phone ? <div className="mt-4 grid grid-cols-2 gap-2"><a href={`tel:${one.phone}`} className={line}><Phone className="size-5" />Qo&apos;ng&apos;iroq</a><a href={`https://t.me/${one.phone}`} target="_blank" rel="noopener" className={line}><Send className="size-5" />Telegram</a></div> : null}
        <dl className="mt-4 grid gap-2.5 text-[15.5px]">{([["Telefon", one.phone ? showPhone(one.phone) : "Yozmagan"], ["Google", one.email || "Ulanmagan"], ["Biznes", one.business || "Yozmagan"], ["Yo'nalish", nicheName(one.niche) || "Tanlamagan"], ["Ro'yxatdan o'tgan", full(one.created_at)], ["Oxirgi kirgan", full(one.last_seen)]] as const).map(([label, value]) => <div key={label} className="flex justify-between gap-4"><dt className={muted}>{label}</dt><dd className="min-w-0 break-words text-right font-medium">{value}</dd></div>)}</dl>
        {one.phone ? <p className={cn("mt-3 text-[14px] leading-snug", muted)}>Raqamni egasi o&apos;zi yozgan, SMS bilan tekshirilmagan.</p> : null}
        {one.sites.map((site) => <a key={site.id} href={`/s/${site.slug}`} target="_blank" rel="noopener" className="mt-3 flex min-h-[60px] items-center justify-between gap-3 rounded-[14px] bg-[#F6F1FE] px-4 py-2.5"><span className="min-w-0"><b className="block truncate">{site.name}</b><span className={cn("text-[14.5px]", muted)}>{site.products} ta mahsulot, {site.orders} ta buyurtma</span></span><ExternalLink className="size-5 shrink-0" /></a>)}
      </div>
      <h3 className="border-t border-[#F0EBF8] px-5 pb-1 pt-4 text-[17px] font-bold">Amallari</h3>
      {events.id !== ids ? <None>O&apos;qilmoqda...</None> : events.list?.length ? <Feed events={events.list} people={people} sites={data?.sites ?? []} named={false} /> : <None>{events.list ? "Hali amal yo'q." : "O'qilmadi. Yangilab ko'ring."}</None>}
    </Card>
  ) : null;
  return (
    <Frame title="Egalar" error={error} load={load} wait={!data} side={<button type="button" onClick={save} className={line}><Download className="size-5" />Excel</button>}>
      <div className={cn("grid items-start gap-4", one && "xl:grid-cols-[1fr_400px]")}>
        <div className={cn("grid min-w-0 gap-3", one && "max-xl:hidden")}>
          <Find value={find} set={setFind} hint="Ism, telefon yoki biznes" />
          <Tabs at={tab} set={setTab} list={["Hammasi", ...LEVELS].map((label, index) => `${label} (${index ? people.filter((item) => levelOf(item) === index - 1).length : people.length})`)} />
          <Card className="overflow-hidden">
            {shown.map((item) => (
              <button key={item.id} type="button" aria-pressed={open === item.id} onClick={() => setOpen(item.id)} className={cn("flex w-full items-center gap-3.5 border-b border-[#F0EBF8] px-4 py-3.5 text-left last:border-0 lg:px-5", open === item.id ? "bg-[#F6F1FE]" : "hover:bg-[#FBF9FE]")}>
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[#EDE2FF] text-[18px] font-extrabold text-[#5A0BCB]">{nameOf(item)[0].toUpperCase()}</span>
                <span className="min-w-0 flex-1 leading-snug"><b className="block truncate">{nameOf(item)}</b><span className={cn("block truncate text-[14.5px]", muted)}>{[item.business, nicheName(item.niche)].filter(Boolean).join(", ") || item.email || "Hali tanlamagan"}</span><span className="mt-1.5 block sm:hidden"><Pill tone={TONE[levelOf(item)]}>{LEVELS[levelOf(item)]}</Pill></span></span>
                <span className="hidden w-[150px] shrink-0 text-[15px] tabular-nums lg:block">{item.phone ? showPhone(item.phone) : <span className={muted}>{item.email ? "Google bilan" : "Raqami yo'q"}</span>}</span>
                <span className="hidden w-[180px] shrink-0 sm:block"><Pill tone={TONE[levelOf(item)]}>{LEVELS[levelOf(item)]}</Pill></span>
                <time dateTime={item.last_seen} className={cn("shrink-0 text-right text-[14px] sm:w-[96px]", muted)}>{when(item.last_seen)}</time>
              </button>
            ))}
            {shown.length ? null : <None>{people.length ? "Mos egasi topilmadi." : "Hali hech kim ro'yxatdan o'tmagan. Yangi egalar shu yerda chiqadi."}</None>}
          </Card>
        </div>
        {card}
      </div>
    </Frame>
  );
}

export function AdminSites() {
  const { data, people, error, load } = useData();
  const [find, setFind] = useState("");
  const list = (data?.sites ?? []).filter((one) => has(`${one.name} ${one.slug}`, find));
  const owner = (site: Site) => { const who = people.find((one) => one.sites.includes(site)); return who ? nameOf(who) : ""; };
  return (
    <Frame title="Saytlar" error={error} load={load} wait={!data} side={<button type="button" onClick={() => downloadTable("saytlar.csv", [["Nomi", "Manzil", "Yo'nalish", "Egasi", "Mahsulotlar", "Buyurtmalar", "Summa", "Ochilgan", "Yangilangan"], ...list.map((one) => [one.name, one.slug, nicheName(one.niche), owner(one), one.products, one.orders, Number(one.total), full(one.created_at), full(one.updated_at)])])} className={line}><Download className="size-5" />Excel</button>}>
      <Find value={find} set={setFind} hint="Sayt nomi yoki manzili" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">{list.map((one) => (
        <Card key={one.id} className="p-5">
          <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="truncate text-[19px] font-bold">{one.name}</h2><p className={cn("truncate text-[15px]", muted)}>{[nicheName(one.niche), owner(one)].filter(Boolean).join(", ")}</p></div><Pill tone={one.published ? "green" : "gray"}>{one.published ? "Internetda" : "Yopiq"}</Pill></div>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center">{([["Mahsulot", one.products], ["Buyurtma", one.orders], ["Oxirgisi", one.last_order ? when(one.last_order) : "Yo'q"]] as const).map(([label, value]) => <div key={label} className="rounded-[12px] bg-[#F8F6FD] px-1.5 py-2.5"><dt className={cn("text-[13.5px]", muted)}>{label}</dt><dd className="mt-0.5 text-[15.5px] font-bold leading-tight">{value}</dd></div>)}</dl>
          <p className="mt-3 flex justify-between text-[15px]"><span className={muted}>Savdo</span><b>{som(one.total)}</b></p>
          <a href={`/s/${one.slug}`} target="_blank" rel="noopener" className={cn(line, "mt-4")}><ExternalLink className="size-5" />Saytni ochish</a>
        </Card>
      ))}</div>
      {list.length ? null : <Card><None>{data?.sites.length ? "Mos sayt topilmadi." : "Hali sayt chiqarilmagan."}</None></Card>}
    </Frame>
  );
}

export function AdminOrders() {
  const { data, error, load } = useData();
  const orders = data?.orders ?? [];
  return (
    <Frame title="Buyurtmalar" error={error} load={load} wait={!data}>
      <Card className="overflow-hidden">
        {orders.map((one) => { const site = data?.sites.find((item) => item.id === one.site_id); const [label, tone] = STATUS[one.status] ?? [one.status, "gray" as const]; return (
          <div key={one.id} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-[#F0EBF8] px-5 py-3.5 last:border-0">
            <span className="min-w-0 flex-1 basis-[170px] leading-snug"><b>№{one.number}</b><span className={cn("block truncate text-[14.5px]", muted)}>{site?.name}, {when(one.created_at)}</span></span>
            <b className="tabular-nums sm:w-[150px] sm:text-right">{som(one.total)}</b><span className="sm:w-[140px]"><Pill tone={tone}>{label}</Pill></span>
          </div>
        ); })}
        {orders.length ? null : <None>Hali buyurtma yo&apos;q.</None>}
      </Card>
      {orders.length ? <p className={cn("mt-3 text-[14.5px]", muted)}>Oxirgi 300 ta. Xaridorning ismi va telefonini faqat do&apos;kon egasi ko&apos;radi.</p> : null}
    </Frame>
  );
}

const GROUPS: [string, string[]][] = [["Hammasi", []], ["Yangi egalar", ["royxat", "google", "yonalish", "nom"]], ["Saytlar", ["sayt", "chiqdi", "yangiladi", "dizayn"]], ["Mahsulotlar", ["mahsulot", "narx", "ochirdi", "aksiya"]], ["Buyurtmalar", ["buyurtma", "holat"]], ["To'lovlar", ["tolov"]], ["Panel", ["kirdi", "daftar", "ulandi", "uzildi"]]];
export function AdminEvents() {
  const { data, people, error, load } = useData();
  const [tab, setTab] = useState(0);
  const list = (data?.events ?? []).filter((one) => !tab || GROUPS[tab][1].includes(one.kind));
  return (
    <Frame title="Amallar" error={error} load={load} wait={!data}>
      <Tabs at={tab} set={setTab} list={GROUPS.map(([label]) => label)} />
      <Card className="mt-4">{list.length ? <Feed events={list} people={people} sites={data?.sites ?? []} /> : <None>Bu yerda hali amal yo&apos;q.</None>}</Card>
    </Frame>
  );
}
