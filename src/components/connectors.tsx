"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Copy, LoaderCircle, RefreshCw, TriangleAlert, Unplug, X } from "lucide-react";
import { Ask, Sheet, box, softBtn } from "./shop-kit";
import { NEWER } from "./food-kit";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { changedStore } from "@/lib/device";
import { joinGoods, type GoodsAnswer, type Link as Tie, type LinkKind, type LinksAnswer } from "@/lib/links";
import { publishSite } from "@/lib/online";
import { useSite, useWords } from "@/lib/own";
import { SAMPLE } from "@/lib/sample";

/** "Connector": programs the owner already works with. One press, a key or an account, his consent, and the data moves by itself. */

type One = { kind: LinkKind; name: string; mark: string; tone: string; job: string; what: (one: string) => string };
const ALL: One[] = [
  { kind: "hamyon", name: "HamyonAPI", mark: "H", tone: "#0E7A4B", job: "To'lov", what: () => "Mijoz saytda karta orqali to'laydi, pul o'zingizning kartangizga tushadi" },
  { kind: "billz", name: "BILLZ", mark: "B", tone: "#1F2A44", job: "Kassa", what: () => "Tovar, narx va son kassa bilan saytda bir xil turadi" },
  { kind: "amocrm", name: "amoCRM", mark: "a", tone: "#1267B1", job: "CRM", what: (one) => `Har bir yangi ${one} bitim bo'lib tushadi` },
  { kind: "bitrix", name: "Bitrix24", mark: "24", tone: "#0B7FA5", job: "CRM", what: (one) => `Har bir yangi ${one} bitim bo'lib tushadi` },
];
const ACCENT: Record<string, string> = { kafe: "#C8170F", atir: "#6B2190", klinika: "#0057E8", salon: "#9C1C86" };
const clock = (iso: string) => { const at = new Date(iso); const two = (value: number) => String(value).padStart(2, "0"); return `${at.toDateString() === new Date().toDateString() ? "bugun" : `${two(at.getDate())}.${two(at.getMonth() + 1)}`} ${two(at.getHours())}:${two(at.getMinutes())}`; };
const count = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const main = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-[var(--cn)] font-bold text-white transition-[filter] hover:brightness-110 disabled:opacity-60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--cn)]";
const soft = "text-[#4C5169]";
const SAID: Record<string, string> = { key: "Kalit ishlamadi. Uni to'liq nusxalaganingizni tekshiring.", input: "Kalit to'liq emas. Uni qaytadan nusxalab qo'ying.", limit: "Juda ko'p urinish. Bir soatdan keyin qayta urining.", down: "Dastur javob bermadi. Bir daqiqadan keyin qayta bosing.", busy: "Dastur hozir band. Bir daqiqadan keyin qayta bosing.", owner: "Bu qurilma do'kondan uzilgan. Hisobingizga qayta kiring." };

function Mark({ one, size = 50 }: { one: One; size?: number }) {
  return <span aria-hidden className="grid shrink-0 place-items-center rounded-[14px] font-black tracking-[-0.05em] text-white" style={{ background: one.tone, width: size, height: size, fontSize: size * 0.46 }}>{one.mark}</span>;
}

export function Connectors() {
  const app = useApp();
  const { own, online, token, sites, activeSiteId, toast } = app;
  const words = useWords();
  const niche = sites.find((site) => site.id === activeSiteId)?.niche ?? "";
  const [data, setData] = useState<LinksAnswer | null>(null);
  const [failed, setFailed] = useState("");
  const [open, setOpen] = useState<LinkKind | null>(null);
  const [cut, setCut] = useState<LinkKind | null>(null);
  const [run, setRun] = useState(false);
  /** Grows when the owner comes back from amoCRM, so an open window starts from the next step. */
  const [turn, setTurn] = useState(0);
  const live = own && online && Boolean(token);
  // Klinikada tovar sotilmaydi, shuning uchun kassa u yerda ko'rinmaydi.
  const list = ALL.filter((one) => one.kind !== "billz" || niche !== "klinika");
  const accent = ACCENT[niche] ?? "#5A0BCB";

  const call = useCallback(async (method: string, body?: unknown) => {
    const response = await fetch("/api/ulanish", { method, headers: { "x-sayt-token": token, ...(body ? { "Content-Type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined }).catch(() => null);
    const answer = (await response?.json().catch(() => null)) as Record<string, unknown> | null;
    return { ok: Boolean(response?.ok), answer, said: response ? String(answer?.text ?? SAID[String(answer?.error)] ?? "Bajarilmadi. Bir ozdan keyin qayta bosing.") : "Internet yo'q. Ulanishni tekshirib qayta bosing." };
  }, [token]);
  const load = useCallback(async () => {
    const { ok, answer, said } = await call("GET");
    if (ok) { setData(answer as unknown as LinksAnswer); setFailed(""); } else setFailed(said);
    return ok ? (answer as unknown as LinksAnswer) : null;
  }, [call]);
  useEffect(() => {
    if (!live) return;
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [live, load]);

  // amoCRM oynasidan qaytish: kichik oyna o'zi yopiladi, asosiy oyna davom etadi.
  const back = useRef(load);
  useEffect(() => { back.current = load; });
  useEffect(() => {
    if (!live) return;
    const line = new BroadcastChannel("ss-connector");
    const go = async (how: string) => {
      if (how !== "ok") { toast("error", how === "rad" ? "amoCRM'da ruxsat berilmadi" : "amoCRM ulanmadi. Qayta bosing"); return; }
      await back.current();
      setTurn((old) => old + 1);
      setOpen("amocrm");
    };
    line.onmessage = (event) => void go(String(event.data));
    const how = new URLSearchParams(window.location.search).get("amo");
    if (how) {
      window.history.replaceState(null, "", window.location.pathname);
      line.postMessage(how);
      window.close();
      window.setTimeout(() => void go(how), 400);
    }
    return () => line.close();
  }, [live, toast]);

  const tie = (kind: LinkKind) => data?.links.find((one) => one.kind === kind);
  const begin = (kind: LinkKind) => { if (live) setOpen(kind); else toast("info", "Avval saytni internetga chiqaring"); };
  const drop = async (kind: LinkKind) => {
    const { ok, said } = await call("DELETE", { kind });
    if (!ok) { toast("error", said); return; }
    toast("success", "Uzildi");
    void load();
  };
  const take = useTake(call);
  const renew = async (shop: string) => {
    setRun(true);
    const done = await take(shop);
    setRun(false);
    if (done.ok) { toast("success", done.added ? `${count(done.added)} ta yangi tovar qo'shildi` : "Narx va sonlar yangilandi"); void load(); } else toast("error", done.said);
  };

  return (
    <div className={cn("connector text-[#14182B]", niche === "kafe" && "p-[14px] md:p-5", niche === "salon" && "md:p-2", !own && "p-4 md:p-8")} style={{ ["--cn" as string]: accent }}>
      <h1 className="min-h-[44px] text-[26px] font-extrabold leading-[1.2] tracking-[-0.04em] md:text-[32px]">Connector</h1>
      {!live ? (
        <div className="mt-3 flex max-w-[980px] flex-wrap items-center gap-x-5 gap-y-3 rounded-[16px] bg-[#FFF3CF] px-5 py-4 text-[16.5px] font-medium text-[#4A3200]"><span className="mr-auto">Dastur ulash uchun saytingiz internetda bo&apos;lishi kerak.</span><Link href={own ? "/boshlash/nashr" : "/boshlash"} className="inline-flex h-11 items-center rounded-[12px] bg-[#4A3200] px-5 text-[16px] font-bold text-white">{own ? "Saytni chiqarish" : "Sayt ochish"}</Link></div>
      ) : failed && !data ? <div role="alert" className="mt-3 flex max-w-[980px] flex-wrap items-center gap-4 rounded-[16px] bg-[#FFE9E8] px-5 py-4 text-[16.5px] text-[#8A1212]"><span className="mr-auto">{failed}</span><button type="button" onClick={() => void load()} className={cn(softBtn, "h-11 px-5 text-[16px]")}>Qayta urinish</button></div> : null}
      <ul className="mt-3 max-w-[980px] divide-y divide-[#E8E9F0] overflow-hidden rounded-[20px] border border-[#E4E5EE] bg-white">
        {list.map((one) => {
          const now = tie(one.kind);
          const on = now?.state === "ulangan";
          const dead = now?.state === "xato";
          return (
            <li key={one.kind} data-connector={one.kind} data-state={now?.state ?? "yoq"} className="p-4 md:px-6 md:py-5">
              <div className="flex items-center gap-3.5 md:gap-5">
                <Mark one={one} />
                <div className="min-w-0 flex-1 leading-snug"><h2 className="flex flex-wrap items-baseline gap-x-2.5 text-[19px] font-extrabold tracking-[-0.03em]">{one.name}<span className={cn("text-[15px] font-medium tracking-normal", soft)}>{one.job}</span></h2><p className={cn("mt-0.5 text-[15.5px] max-md:hidden", soft)}>{one.what(words.one.toLowerCase())}</p></div>
                {on ? <span className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#DDF5E4] px-3.5 text-[15px] font-bold text-[#0F5A2A]"><Check className="size-[18px]" strokeWidth={3} />Ulangan</span> : <button type="button" disabled={live && !data} onClick={() => begin(one.kind)} aria-label={`${one.name}: ${dead ? "qayta ulash" : "ulash"}`} className={cn(main, "h-11 shrink-0 px-5 text-[16px] md:h-12 md:px-7")}>{dead ? "Qayta ulash" : "Ulash"}</button>}
              </div>
              <p className={cn("mt-2.5 text-[15.5px] leading-snug md:hidden", soft)}>{one.what(words.one.toLowerCase())}</p>
              {now?.problem && now.state !== "kutilmoqda" ? <p role="status" className={cn("mt-3 flex items-start gap-2.5 rounded-[12px] px-3.5 py-2.5 text-[15.5px] leading-snug", dead ? "bg-[#FFE9E8] text-[#8A1212]" : "bg-[#FFF3CF] text-[#4A3200]")}><TriangleAlert className="mt-px size-[19px] shrink-0" />{now.problem}</p> : null}
              {on && now ? (
                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-[14px] bg-[#F5F6FA] py-2 pl-4 pr-2 text-[15.5px]">
                  <span className="mr-auto min-w-0 py-1 leading-snug">{one.kind === "billz" ? <><b>{count(now.info.goods ?? 0)} ta tovar</b>{now.info.since ? `, ${clock(now.info.since)} da yangilangan` : ""}</> : one.kind === "hamyon" ? <><b>{now.title}</b>{now.info.card ? `, karta **** ${now.info.card}` : ""}</> : <><b>{now.title}</b>, {count(now.info.sent ?? 0)} ta {words.one.toLowerCase()} yuborilgan</>}</span>
                  <span className="flex gap-2 max-md:w-full max-md:pr-2">
                    {one.kind === "billz" ? <button type="button" disabled={run} onClick={() => void renew(now.info.shop ?? "")} className={cn(softBtn, "h-11 px-4 text-[15.5px] max-md:flex-1")}><RefreshCw className={cn("size-[18px]", run && "ss-spin")} />{run ? "Yangilanmoqda" : "Yangilash"}</button> : null}
                    <button type="button" onClick={() => setCut(one.kind)} className="inline-flex h-11 items-center justify-center gap-2 rounded-[12px] px-4 text-[15.5px] font-bold text-[#A81616] hover:bg-[#FFE9E8] max-md:flex-1"><Unplug className="size-[18px]" />Uzish</button>
                  </span>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {open && data ? <Window key={`${open}${turn}`} one={ALL.find((one) => one.kind === open)!} tie={tie(open)} site={data.site} call={call} take={take} accent={accent} done={() => void load()} close={() => { setOpen(null); void load(); }} /> : null}
      {cut ? <Ask title={`${ALL.find((one) => one.kind === cut)!.name} uzilsinmi?`} text={cut === "billz" ? "Ko'chgan tovarlar saytda qoladi, lekin narxi va soni endi o'zi yangilanmaydi. Kalit o'chiriladi." : cut === "hamyon" ? "Mijozlar saytda karta orqali to'lay olmaydi. Kalit o'chiriladi." : "Yangi buyurtmalar CRM'ga tushmaydi. Yuborilganlari u yerda qoladi. Kalit o'chiriladi."} yes="Ha, uzish" act={() => void drop(cut)} close={() => setCut(null)} /> : null}
    </div>
  );
}

type Call = (method: string, body?: unknown) => Promise<{ ok: boolean; answer: Record<string, unknown> | null; said: string }>;
type Taken = { ok: true; added: number; renewed: number; skipped: GoodsAnswer["skipped"] } | { ok: false; said: string };
/** Reads the till, joins its goods to the shop's own and puts the result on the live site at once. */
function useTake(call: Call) {
  const app = useApp();
  const site = useSite();
  const now = useRef({ app, site });
  useEffect(() => { now.current = { app, site }; });
  return useCallback(async (shop: string): Promise<Taken> => {
    if (now.current.app.products.some((one) => one.id.startsWith(`${SAMPLE}-`))) return { ok: false, said: "Panelda namuna ochiq. Avval \"Namunani o'chirish\"ni bosing." };
    const { ok, answer, said } = await call("POST", { act: "tovar", kind: "billz", shop });
    if (!ok) return { ok: false, said };
    const { app: at, site: shopSite } = now.current;
    const { goods, skipped } = answer as unknown as GoodsAnswer;
    // Salonda tovar xizmatlar qatoriga emas, joyida sotiladigan mahsulotlarga tushadi.
    const salon = at.sites.find((one) => one.id === at.activeSiteId)?.niche === "salon";
    const { products, added, renewed } = joinGoods(at.products, salon ? goods.map((one) => ({ ...one, kind: "mahsulot" as const, offline: true })) : goods);
    const result = await publishSite({ ...at, products }, at.slug, shopSite.name);
    if (result.state === "newer") { window.dispatchEvent(new Event(NEWER)); return { ok: false, said: "Do'kon boshqa qurilmada o'zgargan. Ochilgan oynada nusxani tanlab, qayta bosing." }; }
    if (!("token" in result)) return { ok: false, said: result.state === "big" ? "Tovarlar juda ko'p, saytga sig'madi. BILLZ'da bitta filialni tanlab ko'ring." : "Saytga yozilmadi. Internetni tekshirib qayta bosing." };
    at.setSite({ sections: at.sections, style: at.style, products });
    changedStore.write({ ...changedStore.read(), [at.activeSiteId]: false });
    return { ok: true, added, renewed, skipped };
  }, [call]);
}

function Steps({ list }: { list: React.ReactNode[] }) {
  return <ol className="grid gap-3">{list.map((one, index) => <li key={index} className="flex gap-3 text-[16.5px] leading-[1.4]"><span aria-hidden className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-[var(--cn)] text-[14px] font-bold text-white">{index + 1}</span><span className="min-w-0 flex-1">{one}</span></li>)}</ol>;
}
function Moves({ yes, no }: { yes: string[]; no: string[] }) {
  return (
    <div className="grid gap-4 text-[16.5px] leading-[1.4]">
      <div><h3 className="mb-1.5 font-extrabold">O&apos;tadi</h3><ul className="grid gap-1.5">{yes.map((one) => <li key={one} className="flex gap-2.5"><Check className="mt-0.5 size-5 shrink-0 text-[#12803C]" strokeWidth={3} />{one}</li>)}</ul></div>
      <div><h3 className="mb-1.5 font-extrabold">O&apos;tmaydi</h3><ul className="grid gap-1.5">{no.map((one) => <li key={one} className={cn("flex gap-2.5", soft)}><X className="mt-0.5 size-5 shrink-0 text-[#9A2B2B]" strokeWidth={3} />{one}</li>)}</ul></div>
    </div>
  );
}
const Away = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--cn)] underline underline-offset-3">{children}</a>;

/** One window for all: the key or the account, then the owner's consent, then the result. */
function Window({ one, tie, site, call, take, accent, done, close }: { one: One; tie?: Tie; site: string; call: Call; take: (shop: string) => Promise<Taken>; accent: string; done: () => void; close: () => void }) {
  const { toast } = useApp();
  const router = useRouter();
  const words = useWords();
  const [now, setNow] = useState<Tie | null>(tie?.state === "kutilmoqda" && (one.kind !== "amocrm" || tie.title) ? tie : null);
  const [key, setKey] = useState("");
  const [id, setId] = useState("");
  const [shop, setShop] = useState(tie?.info.shop ?? "");
  const [past, setPast] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [end, setEnd] = useState<Extract<Taken, { ok: true }> | true | null>(null);
  const item = words.one.toLowerCase();
  const field = cn(box, "h-[52px] !border-[#C9CBDA] focus:!border-[var(--cn)] focus:!shadow-none");
  const address = typeof window === "undefined" ? "" : `${window.location.origin}/api/ulanish/hamyon?sayt=${site}`;

  const check = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!key.trim() || (one.kind === "hamyon" && !id.trim())) { setError(one.kind === "hamyon" ? "Do'kon ID va kalitni yozing" : "Kalitni qo'ying"); return; }
    setBusy(true); setError("");
    const { ok, answer, said } = await call("POST", { act: "kalit", kind: one.kind, key: key.trim(), id: id.trim() });
    setBusy(false);
    if (!ok) { setError(said); return; }
    setKey("");
    setNow((answer as { link: Tie }).link);
  };
  const amo = async () => {
    // Oyna bosish paytida ochiladi, aks holda telefon uni to'sib qo'yadi.
    const view = window.open("", "amocrm", "width=750,height=620");
    setBusy(true); setError("");
    const { ok, answer, said } = await call("POST", { act: "amo", kind: "amocrm" });
    setBusy(false);
    if (!ok) { view?.close(); setError(said); return; }
    if (view) view.location.href = String(answer!.url); else window.location.assign(String(answer!.url));
  };
  const agree = async () => {
    if (busy) return;
    setBusy(true); setError("");
    let taken: Taken | null = null;
    if (one.kind === "billz") {
      taken = await take(shop);
      if (!taken.ok) { setBusy(false); setError(taken.said); return; }
    }
    const { ok, said } = await call("POST", { act: "rozi", kind: one.kind, past });
    setBusy(false);
    if (!ok) { setError(said); return; }
    setEnd(taken?.ok ? taken : true);
    done();
  };
  const refuse = async () => { setBusy(true); await call("DELETE", { kind: one.kind }); close(); };
  const copy = () => void navigator.clipboard?.writeText(address).then(() => toast("success", "Manzil nusxalandi"), () => toast("error", "Nusxalab bo'lmadi"));
  const wrong = error ? <p role="alert" className="mt-4 rounded-[12px] bg-[#FFE9E8] px-4 py-3 text-[16px] font-medium leading-snug text-[#8A1212]">{error}</p> : null;
  const spin = <LoaderCircle className="size-5 ss-spin" />;

  let title = `${one.name}'ni ulash`;
  let body: React.ReactNode;
  if (end) {
    title = "Ulandi";
    body = (
      <>
        <div className="flex items-center gap-4 rounded-[16px] bg-[#DDF5E4] px-4 py-4 text-[#0F4F25]"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#1B9A4B] text-white"><Check className="size-7" strokeWidth={3} /></span><p className="text-[17px] font-medium leading-snug">{end !== true ? <><b>{count(end.added)} ta tovar saytga qo&apos;shildi</b>{end.renewed ? `, ${count(end.renewed)} tasi yangilandi` : ""}.</> : one.kind === "hamyon" ? <>Saytingizda <b>&quot;Karta orqali&quot;</b> to&apos;lovi ochildi.</> : <>Yangi {item} endi <b>{now?.title || one.name}</b>ga o&apos;zi tushadi.</>}</p></div>
        {end !== true ? <ul className={cn("mt-4 grid gap-1.5 text-[16px] leading-snug", soft)}>
          {end.skipped.empty ? <li>{count(end.skipped.empty)} ta tovar omborda yo&apos;q, shuning uchun qo&apos;shilmadi.</li> : null}
          {end.skipped.price ? <li>{count(end.skipped.price)} ta tovarning mos narxi yo&apos;q, qo&apos;shilmadi.</li> : null}
          {end.skipped.more ? <li>{count(end.skipped.more)} ta tovar sig&apos;madi: hozircha 1 500 tagacha.</li> : null}
          <li>Do&apos;konda sotilsa, saytda ham kamayadi. Saytda sotilsa, BILLZ&apos;da otlojka chiqadi: topshirganda kassir shu chekni yopadi.</li>
        </ul> : null}
        <div className="mt-5 grid gap-2.5">{one.kind === "billz" ? <button type="button" onClick={() => router.push(["Yozilish", "Ariza"].includes(words.one) ? "/kabinet/menyu" : "/kabinet/mahsulotlar")} className={cn(main, "h-[54px] text-[17px]")}>Tovarlarni ko&apos;rish<ArrowRight className="size-5" /></button> : null}<button type="button" onClick={close} className={cn(one.kind === "billz" ? softBtn : main, "h-[54px] text-[17px]")}>Tayyor</button></div>
      </>
    );
  } else if (now) {
    title = "Shu ma'lumotga rozimisiz?";
    body = (
      <>
        <div className="mb-5 flex items-center gap-3.5"><Mark one={one} size={46} /><div className="min-w-0 leading-snug"><b className="block truncate text-[18px]">{now.title || one.name}</b><span className={cn("text-[15.5px]", soft)}>{one.kind === "billz" ? `${count(now.info.count ?? 0)} ta tovar topildi` : one.kind === "hamyon" ? (now.info.card ? `Karta **** ${now.info.card}` : "Kalit to'g'ri") : "Akkaunt topildi"}</span></div></div>
        {one.kind === "billz" && (now.info.shops?.length ?? 0) > 1 ? <label className="mb-5 block"><span className="mb-1.5 block text-[16px] font-bold">Qaysi filial saytda sotadi?</span><select name="filial" value={shop} onChange={(event) => setShop(event.target.value)} className={field}><option value="">Hammasi</option>{now.info.shops!.map((branch) => <option key={branch.id} value={branch.id}>{branch.name}</option>)}</select></label> : null}
        {one.kind === "billz" ? <Moves yes={["Tovarning nomi, rasmi, bo'limi, o'lchami va rangi", "Narxi va ombordagi soni, keyin ham o'zi yangilanadi", `BILLZ'ga: saytdagi har bir ${item} otlojka bo'lib yoziladi va soni kamayadi. Unda mijoz ismi va telefoni ham bo'ladi`]} no={["BILLZ'dagi mijozlar, savdo tarixi va xarajatlar"]} />
          : one.kind === "hamyon" ? <Moves yes={["HamyonAPI'ga: to'lov summasi va raqami", "Bizga: pul tushgani haqida javob"]} no={["Mijozning ismi, telefoni va manzili", "Pul biz orqali o'tmaydi, to'g'ri kartangizga tushadi"]} />
            : <Moves yes={[`${one.name}ga: mijozning ismi, telefoni va manzili`, "Nima tanlagani, summasi va izohi"]} no={[`${one.name}dagi mijoz va bitimlaringizni o'qimaymiz`, "Boshqa hech narsa o'zgarmaydi"]} />}
        {one.kind === "hamyon" ? <p className="mt-4 rounded-[12px] bg-[#FFF3CF] px-4 py-3 text-[15.5px] leading-snug text-[#4A3200]">Kalitingiz bizda shifrlangan holda turadi. HamyonAPI qoidasida kalitni boshqaga bermaslik yozilgan, shuning uchun avval ularning yordam xizmatidan ruxsat so&apos;rang.</p> : null}
        {one.kind === "amocrm" || one.kind === "bitrix" ? <label className="mt-5 flex cursor-pointer items-start gap-3 text-[16.5px] leading-snug"><input type="checkbox" name="eski" checked={past} onChange={(event) => setPast(event.target.checked)} className="mt-0.5 size-6 shrink-0 accent-[var(--cn)]" />Oxirgi 30 kunda kelganlarini ham yuborish</label> : null}
        {wrong}
        <div className="mt-5 grid grid-cols-[1fr_1.7fr] gap-2.5"><button type="button" disabled={busy} onClick={() => void refuse()} className={cn(softBtn, "h-[54px] text-[17px]")}>Yo&apos;q</button><button type="button" disabled={busy} onClick={() => void agree()} className={cn(main, "h-[54px] text-[17px]")}>{busy ? <>{spin}{one.kind === "billz" ? "Ko'chirilmoqda" : "Ulanmoqda"}</> : one.kind === "billz" ? "Roziman, ko'chirish" : "Roziman, ulash"}</button></div>
      </>
    );
  } else if (one.kind === "amocrm") {
    body = (
      <>
        <Steps list={["Tugmani bosing, amoCRM oynasi ochiladi.", "Akkauntingizni tanlab, ruxsat bering (\"Разрешить\").", "Shu yerga qaytib, qaysi ma'lumot o'tishiga rozilik berasiz."]} />
        {wrong}
        <button type="button" disabled={busy} onClick={() => void amo()} className={cn(main, "mt-5 h-[54px] w-full text-[17px]")}>{busy ? spin : null}amoCRM&apos;ni ochish</button>
      </>
    );
  } else {
    body = (
      <form onSubmit={check} noValidate>
        {one.kind === "billz" ? <Steps list={["BILLZ sozlamalarida \"Kompaniya\", keyin \"Integratsiya kalitlari\"ni oching.", "Yangi kalit yarating, nomiga Sayt Studio deb yozing. Savdo va otlojkaga ham ruxsat bering.", "Kalitni nusxalab, pastga qo'ying."]} />
          : one.kind === "bitrix" ? <Steps list={["Bitrix24'da \"Приложения\", keyin \"Разработчикам\", keyin \"Другое\"ni oching.", "\"Входящий вебхук\"ni tanlang, huquqlardan faqat CRM'ni belgilab saqlang.", "Chiqqan havolani nusxalab, pastga qo'ying."]} />
            : <Steps list={[<><Away href="https://hamyon-api.uz/login">hamyon-api.uz</Away> ga kirib, kartangizni ulang. Oyiga 10 ta to&apos;lov bepul, ko&apos;pi 15 000 so&apos;m, uni o&apos;zingiz to&apos;laysiz.</>, <>Do&apos;kon qo&apos;shing. Prepare va Complete manziliga shuni qo&apos;ying:<button type="button" onClick={copy} className="mt-2 flex min-h-[48px] w-full items-center gap-3 rounded-[12px] bg-[#F1F2F7] px-3.5 py-2 text-left"><span className="min-w-0 flex-1 break-all text-[14.5px] leading-snug">{address}</span><Copy aria-label="Nusxalash" className="size-5 shrink-0 text-[var(--cn)]" /></button></>, "U bergan do'kon ID va kalitni pastga yozing."]} />}
        <div className="mt-5 grid gap-2.5">
          {one.kind === "hamyon" ? <input name="dokon-id" aria-label="Do'kon ID" placeholder="Do'kon ID" autoComplete="off" spellCheck={false} value={id} onChange={(event) => { setId(event.target.value); setError(""); }} className={field} /> : null}
          <input name="kalit" aria-label={one.kind === "bitrix" ? "Vebhuk havolasi" : "Kalit"} placeholder={one.kind === "bitrix" ? "https://nomi.bitrix24.ru/rest/1/..." : "Kalit"} autoComplete="off" autoCapitalize="none" spellCheck={false} value={key} onChange={(event) => { setKey(event.target.value); setError(""); }} className={field} />
        </div>
        {wrong}
        <button type="submit" disabled={busy} className={cn(main, "mt-4 h-[54px] w-full text-[17px]")}>{busy ? <>{spin}Tekshirilmoqda</> : "Tekshirish"}</button>
      </form>
    );
  }
  return <Sheet title={title} close={close}><div style={{ ["--cn" as string]: accent }}>{body}</div></Sheet>;
}
