"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Check, Clock, Copy, ExternalLink, Gift, LoaderCircle, RefreshCw, Search, Trash2, TriangleAlert } from "lucide-react";
import { Ask, softBtn } from "./shop-kit";
import { PayWindow, type Open } from "./pay-panel";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { cleanDomain, cleanLabel, DOMAIN_YEAR, goodLabel, type DomainRow, type DomainsAnswer } from "@/lib/domain";
import { som } from "@/lib/format";
import { addressOf } from "@/lib/own";
import { TEAM } from "@/lib/contact";

const ACCENT: Record<string, string> = { klub: "#C84A00", kafe: "#C8170F", atir: "#6B2190", klinika: "#0057E8", salon: "#9C1C86" };
const main = "inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-[14px] bg-[var(--cn)] px-6 text-[17px] font-bold text-white transition-[filter] hover:brightness-110 disabled:opacity-60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--cn)]";
const card = "rounded-[20px] border border-[#E4E5EE] bg-white p-4 md:p-6";
const field = "h-[54px] w-full min-w-0 rounded-[14px] border-2 border-[#D5D7E3] bg-white px-4 text-[18px] font-semibold outline-none placeholder:font-medium placeholder:text-[#71768C] focus:border-[var(--cn)]";
const soft = "text-[#4C5169]";
const day = (iso: string) => { const at = new Date(iso); return `${String(at.getDate()).padStart(2, "0")}.${String(at.getMonth() + 1).padStart(2, "0")}.${at.getFullYear()}`; };
const SAID: Record<string, string> = {
  input: "Bu domenga o'xshamaydi. Masalan: dokoningiz.uz", band: "Bu domen band yoki boshqa saytga yozilgan. Sizniki bo'lsa, bizga yozing.", kop: "Bitta saytga ko'pi bilan 5 ta domen yoziladi.", yopiq: "Avval saytingizni internetga chiqaring.", off: "Domen sotuvi hali yoqilmagan.", limit: "Juda ko'p urinish. Bir soatdan keyin qayta urining.",
};
type Named = { name: string; state: "bosh" | "band" | "bilmadik" };

/** The shop's address: the free one, the owner's own domain, or a new one bought through us. */
export function Domains() {
  const app = useApp();
  const { own, online, token, slug, sites, activeSiteId, setDomain, domain, domainStatus, toast } = app;
  const niche = sites.find((site) => site.id === activeSiteId)?.niche ?? "";
  const live = own && online && Boolean(token);
  const [data, setData] = useState<DomainsAnswer | null>(null);
  const [failed, setFailed] = useState("");
  const [open, setOpen] = useState<Open | null>(null);
  const [drop, setDrop] = useState<DomainRow | null>(null);

  const call = useCallback(async (method: string, body?: unknown, path = "/api/domen") => {
    const response = await fetch(path, { method, headers: { "x-sayt-token": token, ...(body ? { "Content-Type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined }).catch(() => null);
    const answer = (await response?.json().catch(() => null)) as Record<string, unknown> | null;
    return { ok: Boolean(response?.ok), answer, said: response ? SAID[String(answer?.error)] ?? "Bajarilmadi. Bir ozdan keyin qayta bosing." : "Internet yo'q. Ulanishni tekshirib qayta bosing." };
  }, [token]);
  const put = useCallback((answer: unknown) => { setData(answer as DomainsAnswer); setFailed(""); }, []);
  const load = useCallback(async () => { const { ok, answer, said } = await call("GET"); if (ok) put(answer); else setFailed(said); }, [call, put]);
  useEffect(() => {
    if (!live) return;
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [live, load]);

  // Ulangan domen panelning hamma joyida (havola, ulashish) bepul manzil o'rnida chiqadi.
  const first = data?.list.find((one) => one.state === "ulandi")?.name ?? "";
  useEffect(() => { if (data && (first !== domain || (first && domainStatus !== "ok"))) setDomain(first, first ? "ok" : "idle"); }, [data, first, domain, domainStatus, setDomain]);

  // Yozuvlar kutilayotganda oyna ochiq tursa, holat o'zi yangilanadi.
  const waiting = data?.list.filter((one) => one.state === "kutilmoqda").map((one) => one.id).join() ?? "";
  useEffect(() => {
    if (!waiting) return;
    const timer = window.setInterval(() => { if (!document.hidden) for (const id of waiting.split(",")) void call("PATCH", { id }).then(({ ok, answer }) => { if (ok) put(answer); }); }, 30_000);
    return () => window.clearInterval(timer);
  }, [waiting, call, put]);

  const pay = async (kind: "uz" | "com") => {
    const { ok, answer } = await call("POST", { item: `domen-${kind}` }, "/api/tolov");
    if (ok) setOpen(answer as unknown as Open); else toast("error", "To'lov ochilmadi. Bir ozdan keyin qayta bosing");
  };
  const copy = (text: string, said: string) => void navigator.clipboard?.writeText(text).then(() => toast("success", said), () => toast("error", "Nusxalab bo'lmadi"));
  const free = addressOf(slug);
  const shown = first || free;
  return (
    <div className={cn("text-[#14182B]", niche === "kafe" && "p-[14px] md:p-5", niche === "salon" && "md:p-2", !own && "p-4 md:p-8")} style={{ ["--cn" as string]: ACCENT[niche] ?? "#5A0BCB" }}>
      <h1 className="min-h-[44px] text-[26px] font-extrabold leading-[1.2] tracking-[-0.04em] md:text-[32px]">Domen</h1>
      {!live ? (
        <div className="mt-3 flex max-w-[980px] flex-wrap items-center gap-x-5 gap-y-3 rounded-[16px] bg-[#FFF3CF] px-5 py-4 text-[16.5px] font-medium text-[#4A3200]"><span className="mr-auto">Domen ulash uchun saytingiz internetda bo&apos;lishi kerak.</span><Link href={own ? "/boshlash/nashr" : "/boshlash"} className="inline-flex h-11 items-center rounded-[12px] bg-[#4A3200] px-5 text-[16px] font-bold text-white">{own ? "Saytni chiqarish" : "Sayt ochish"}</Link></div>
      ) : (
        <div className="mt-3 grid max-w-[980px] gap-4">
          <section data-manzil className={cn(card, "flex flex-wrap items-center gap-x-5 gap-y-3")}>
            <div className="min-w-0 flex-1 basis-[260px]"><h2 className={cn("text-[15.5px] font-medium", soft)}>Saytingiz manzili</h2><p className="break-all text-[21px] font-extrabold leading-tight tracking-[-0.03em] md:text-[27px]">{shown}</p>{first ? <p className={cn("mt-1 text-[15px] [overflow-wrap:anywhere]", soft)}>{free} ham ishlaydi</p> : null}</div>
            <div className="flex gap-2 max-sm:w-full"><button type="button" onClick={() => copy(`https://${shown}`, "Havola nusxalandi")} className={cn(softBtn, "h-12 gap-2 px-5 text-[16px] max-sm:flex-1")}><Copy className="size-[18px]" />Nusxalash</button><a href={first ? `https://${first}` : `/s/${slug}`} target="_blank" rel="noopener" className={cn(softBtn, "h-12 gap-2 px-5 text-[16px] max-sm:flex-1")}><ExternalLink className="size-[18px]" />Ochish</a></div>
          </section>
          {failed && !data ? <div role="alert" className="flex flex-wrap items-center gap-4 rounded-[16px] bg-[#FFE9E8] px-5 py-4 text-[16.5px] text-[#8A1212]"><span className="mr-auto">{failed}</span><button type="button" onClick={() => void load()} className={cn(softBtn, "h-11 px-5 text-[16px]")}>Qayta urinish</button></div> : null}
          {data?.list.map((one) => <Row key={one.id} one={one} pay={() => pay(one.kind === "com" ? "com" : "uz")} payOn={data.pay} drop={() => setDrop(one)} copy={copy} look={async () => { const { ok, answer, said } = await call("PATCH", { id: one.id }); if (!ok) { toast("error", said); return; } put(answer); const now = (answer as unknown as DomainsAnswer).list.find((row) => row.id === one.id); if (now?.state === "ulandi") toast("success", `${one.name} ulandi`); else toast("info", "Hali ko'rinmayapti. Yozuvlar qo'yilgan bo'lsa, biroz kuting"); }} />)}
          {data ? <div className="grid items-start gap-4 lg:grid-cols-2"><Buy data={data} call={call} put={put} pay={pay} start={slug} /><Tie call={call} put={put} /></div> : failed ? null : <p className={cn("py-10 text-center text-[17px]", soft)}>O&apos;qilmoqda...</p>}
        </div>
      )}
      {open ? <PayWindow pay={open} token={token} again={() => { const kind = open.item === "domen-com" ? "com" : "uz"; setOpen(null); void pay(kind); }} close={() => { setOpen(null); void load(); }} /> : null}
      {drop ? <Ask title={`${drop.name} uzilsinmi?`} text={drop.state === "ulandi" ? "Bu manzil bilan kirgan mijozlar saytingizni ko'rmaydi. Domen o'zingizda qoladi, saytingiz bepul manzilda ishlayveradi." : "Bu so'rov o'chiriladi. Saytingiz bepul manzilda ishlayveradi."} yes="Ha, uzish" act={() => { const id = drop.id; setDrop(null); void call("DELETE", { id }).then(({ ok, answer, said }) => { if (ok) put(answer); else toast("error", said); }); }} close={() => setDrop(null)} /> : null}
    </div>
  );
}

type Call = (method: string, body?: unknown, path?: string) => Promise<{ ok: boolean; answer: Record<string, unknown> | null; said: string }>;
const Tag = ({ tone, children }: { tone: "green" | "gold" | "red"; children: ReactNode }) => <span className={cn("inline-flex min-h-9 shrink-0 max-sm:order-last max-sm:mr-auto items-center gap-1.5 rounded-full px-3.5 text-[15px] font-bold", tone === "green" ? "bg-[#DDF5E4] text-[#0F5A2A]" : tone === "red" ? "bg-[#FFE9E8] text-[#8A1212]" : "bg-[#FFF3CF] text-[#4A3200]")}>{children}</span>;

function Row({ one, pay, payOn, drop, copy, look }: { one: DomainRow; pay: () => Promise<void>; payOn: boolean; drop: () => void; copy: (text: string, said: string) => void; look: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [now] = useState(() => Date.now());
  const run = async (act: () => Promise<void>) => { setBusy(true); await act(); setBusy(false); };
  const left = one.until ? Math.ceil((Date.parse(one.until) - now) / 86_400_000) : null;
  const price = one.kind === "oz" ? 0 : DOMAIN_YEAR[one.kind];
  return (
    <section data-domen={one.name} data-state={one.state} className={card}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="min-w-0 flex-1 break-all text-[20px] max-sm:basis-[calc(100%-60px)] font-extrabold tracking-[-0.03em]">{one.name}</h2>
        {one.state === "ulandi" ? <Tag tone="green"><Check className="size-[18px]" strokeWidth={3} />Ulangan</Tag> : one.state === "band" ? <Tag tone="red">Band ekan</Tag> : <Tag tone="gold"><Clock className="size-[17px]" />{one.state === "tolov" ? "To'lov kutilmoqda" : one.state === "olinmoqda" ? "Olinmoqda" : "Yozuv kutilmoqda"}</Tag>}
        {one.kind === "oz" || one.state === "tolov" ? <button type="button" aria-label={`${one.name}: uzish`} onClick={drop} className="grid size-11 place-items-center rounded-[12px] text-[#A81616] hover:bg-[#FFE9E8] max-sm:-my-1.5"><Trash2 className="size-5" /></button> : null}
      </div>
      {one.state === "tolov" ? <div className="mt-3 flex flex-wrap items-center gap-3"><p className={cn("mr-auto text-[16.5px]", soft)}>To&apos;lasangiz, domenni sizning nomingizga olamiz.</p><button type="button" disabled={busy || !payOn} onClick={() => void run(pay)} className={cn(main, "max-sm:w-full")}>{busy ? <LoaderCircle className="size-5 ss-spin" /> : null}{som(price)} to&apos;lash</button></div> : null}
      {one.state === "olinmoqda" ? <p className={cn("mt-2 text-[16.5px] leading-[1.45]", soft)}>Domenni sizning nomingizga olamiz, bunga 2 ish kunigacha ketadi. Rasmiylashtirish uchun jamoamiz siz bilan bog&apos;lanadi. Tayyor bo&apos;lgach, sayt shu manzilda o&apos;zi ochiladi.</p> : null}
      {one.state === "band" ? <p className={cn("mt-2 text-[16.5px] leading-[1.45]", soft)}>Bu nomni olib bo&apos;lmadi. Pastdan boshqa .{one.kind} nom tanlang, qayta to&apos;lamaysiz.</p> : null}
      {one.state === "ulandi" && one.until ? <div className="mt-2 flex flex-wrap items-center gap-3"><p className={cn("mr-auto text-[16.5px]", left !== null && left <= 30 ? "font-semibold text-[#A3230F]" : soft)}>{day(one.until)} gacha{left !== null && left <= 30 ? left > 0 ? `, ${left} kun qoldi` : ", muddati tugagan" : ""}. {one.gift ? "Birinchi yili sovg'a." : ""}</p>{left !== null && left <= 30 && payOn ? <button type="button" disabled={busy} onClick={() => void run(pay)} className={main}>{som(price)}, yana 1 yil</button> : null}</div> : null}
      {one.state === "kutilmoqda" ? one.records.length ? (
        <div className="mt-3">
          <p className={cn("text-[16.5px] leading-[1.45]", soft)}>Domenni olgan joyingizga kiring (masalan, ahost.uz), &quot;DNS&quot; bo&apos;limini oching va shu yozuvlarni qo&apos;shing. Eski A yozuvi bo&apos;lsa, o&apos;chiring.</p>
          <ul className="mt-3 grid gap-2">{one.records.map((row) => (
            <li key={`${row.type}${row.name}${row.value}`} data-yozuv={row.type} className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-3 gap-y-0.5 rounded-[14px] bg-[#F5F6FA] py-2 pl-4 pr-2 sm:grid-cols-[72px_120px_minmax(0,1fr)]">
              <b className="text-[17px]">{row.type}</b><span className="break-all text-[16.5px]"><span className={cn("sm:hidden", soft)}>Nomi: </span>{row.name}</span>
              <span className="flex min-w-0 items-center gap-2 max-sm:col-span-2"><span className="min-w-0 flex-1 break-all text-[16.5px] font-semibold">{row.value}</span><button type="button" aria-label={`${row.value}: nusxalash`} onClick={() => copy(row.value, "Nusxalandi")} className="grid size-11 shrink-0 place-items-center rounded-[12px] text-[var(--cn)] hover:bg-white"><Copy className="size-5" /></button></span>
            </li>
          ))}</ul>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3"><button type="button" disabled={busy} onClick={() => void run(look)} className={cn(main, "max-sm:w-full")}><RefreshCw className={cn("size-5", busy && "ss-spin")} />Tekshirish</button><p className={cn("min-w-0 flex-1 basis-[240px] text-[15.5px] leading-snug", soft)}>Odatda bir soatda ulanadi, ba&apos;zan bir kungacha. Qiyin bo&apos;lsa, <a href={TEAM.telegramUrl} target="_blank" rel="noopener" className="font-bold text-[var(--cn)] underline underline-offset-4">bizga yozing</a>.</p></div>
        </div>
      ) : <p className={cn("mt-2 text-[16.5px] leading-[1.45]", soft)}>Domen olindi, sayt bilan ulanmoqda. Bir kungacha vaqt ketadi.</p> : null}
    </section>
  );
}

/** A new domain: the name, whether it is free, the price, and one button. */
function Buy({ data, call, put, pay, start }: { data: DomainsAnswer; call: Call; put: (answer: unknown) => void; pay: (kind: "uz" | "com") => Promise<void>; start: string }) {
  const { toast } = useApp();
  const [text, setText] = useState(() => start.replace(/-/g, ""));
  const [names, setNames] = useState<Named[] | null>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const seek = async (event: FormEvent) => {
    event.preventDefault();
    const label = cleanLabel(text);
    if (!goodLabel(label)) { setError("Kamida 3 ta lotin harfi yoki raqam yozing."); return; }
    setError(""); setNames(null); setBusy("seek");
    const { ok, answer, said } = await call("GET", undefined, `/api/domen?nom=${label}`);
    setBusy("");
    if (ok) setNames((answer as { names: Named[] }).names); else setError(said);
  };
  const failed = (zone: string) => data.list.some((one) => one.state === "band" && one.kind === zone);
  const take = async (name: string) => {
    const zone = name.endsWith(".com") ? "com" : "uz";
    setBusy(name);
    const { ok, answer, said } = await call("POST", { buy: name.replace(/\.[a-z]+$/, ""), zone });
    if (ok) {
      put(answer);
      setNames(null);
      if ((answer as unknown as DomainsAnswer).list.find((one) => one.name === name)?.state === "tolov") await pay(zone); else toast("success", "So'rov qabul qilindi");
    } else setError(said);
    setBusy("");
  };
  return (
    <section data-olish className={card}>
      <h2 className="text-[21px] font-extrabold tracking-[-0.03em]">Yangi domen olish</h2>
      {data.gift ? <p className="mt-2 flex items-center gap-2.5 rounded-[12px] bg-[#DDF5E4] px-3.5 py-2.5 text-[16px] font-semibold leading-snug text-[#0F4F25]"><Gift className="size-5 shrink-0" />Bitta .uz domen 1 yilga sovg&apos;a</p> : null}
      <form onSubmit={(event) => void seek(event)} className="mt-3 flex gap-2">
        <input aria-label="Domen nomi" value={text} onChange={(event) => { setText(event.target.value); setNames(null); setError(""); }} placeholder="dokoningiz" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={60} className={field} />
        <button type="submit" aria-label="Bo'shligini tekshirish" disabled={busy !== ""} className={cn(main, "h-[54px] !px-4")}>{busy === "seek" ? <LoaderCircle className="size-6 ss-spin" /> : <Search className="size-6" />}</button>
      </form>
      {error ? <p role="alert" className="mt-2.5 flex items-start gap-2 text-[16px] font-medium leading-snug text-[#8A1212]"><TriangleAlert className="mt-px size-5 shrink-0" />{error}</p> : null}
      {names ? (
        <ul ref={list} aria-live="polite" className="mt-3 divide-y divide-[#E8E9F0]">{names.map((one) => {
          const zone = one.name.endsWith(".com") ? "com" : "uz";
          const gift = zone === "uz" && data.gift;
          const ready = gift || data.pay || failed(zone);
          return (
            <li key={one.name} data-nom={one.name} data-bosh={one.state} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
              <span className="min-w-0 flex-1 basis-[170px] leading-snug"><b className="block break-all text-[18px]">{one.name}</b><span className={cn("text-[15.5px]", soft)}>{one.state === "band" ? "Band" : failed(zone) ? "To'langan" : gift ? `Hozir 0 so'm, keyingi yildan ${som(DOMAIN_YEAR.uz)}` : `${som(DOMAIN_YEAR[zone])} / yil`}{one.state === "bilmadik" ? ". Bo'shligini jamoamiz aniqlaydi" : ""}</span></span>
              {one.state === "band" ? null : <button type="button" disabled={busy !== "" || !ready} onClick={() => void take(one.name)} className={cn(main, "min-h-12 !px-5")}>{busy === one.name ? <LoaderCircle className="size-5 ss-spin" /> : null}{gift || failed(zone) ? "Olish" : "Sotib olish"}</button>}
            </li>
          );
        })}</ul>
      ) : <p className={cn("mt-3 text-[16px] leading-snug", soft)}>.uz yiliga {som(DOMAIN_YEAR.uz)}, .com yiliga {som(DOMAIN_YEAR.com)}. Domen sizning nomingizga olinadi.</p>}
      {names && !data.pay && !data.gift ? <p className="mt-1 rounded-[12px] bg-[#FFF3CF] px-3.5 py-2.5 text-[16px] font-medium leading-snug text-[#4A3200]">Karta orqali to&apos;lov hali yoqilmagan. Domen kerak bo&apos;lsa, <a href={TEAM.telegramUrl} target="_blank" rel="noopener" className="font-bold underline underline-offset-4">bizga yozing</a>.</p> : null}
    </section>
  );
}

/** A domain the owner already has. */
function Tie({ call, put }: { call: Call; put: (answer: unknown) => void }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const send = async (event: FormEvent) => {
    event.preventDefault();
    const name = cleanDomain(text);
    if (!name) { setError(SAID.input); return; }
    setBusy(true); setError("");
    const { ok, answer, said } = await call("POST", { own: name });
    setBusy(false);
    if (ok) { put(answer); setText(""); } else setError(said);
  };
  return (
    <section data-ulash className={card}>
      <h2 className="text-[21px] font-extrabold tracking-[-0.03em]">O&apos;z domenim bor</h2>
      <form onSubmit={(event) => void send(event)} className="mt-3 grid gap-2.5">
        <input aria-label="Domeningiz" value={text} onChange={(event) => { setText(event.target.value); setError(""); }} placeholder="dokoningiz.uz" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={120} className={field} />
        {error ? <p role="alert" className="flex items-start gap-2 text-[16px] font-medium leading-snug text-[#8A1212]"><TriangleAlert className="mt-px size-5 shrink-0" />{error}</p> : null}
        <button type="submit" disabled={busy} className={main}>{busy ? <LoaderCircle className="size-5 ss-spin" /> : null}Bepul ulash</button>
      </form>
    </section>
  );
}
