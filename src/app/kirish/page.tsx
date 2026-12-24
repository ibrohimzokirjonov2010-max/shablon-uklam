"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BellRing, Copy, ShoppingBag } from "lucide-react";
import { Brand, W, mainBtn } from "@/components/wizard-ui";
import { GoogleButton, inApp } from "@/components/google-button";
import { cleanPhone, groupPhone, typePhone } from "@/lib/phone";
import { screensOf } from "@/components/start-flow";
import { useWizard, wizardNow } from "@/lib/wizard";
import { cn } from "@/lib/cn";
import { useApp, type ServerSite } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";

type Ways = { sms: boolean; google: string; me: { email: string; name: string } | null; app: boolean };

export default function AuthPage() {
  const { auth, patchAuth, patchOnboarding, own, restoreSites, account, patchAccount, token, online, saved, toast } = useApp();
  const [name, setName] = useState(account.name === SAMPLE_OWNER ? "" : account.name ?? "");
  const router = useRouter();
  const [error, setError] = useState("");
  // Qaysi yo'llar ulangan: Google, SMS yoki faqat raqam (panel shu brauzerda qoladi).
  const [ways, setWays] = useState<Ways | null>(null);
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const register = auth.mode === "register";
  const typed = useWizard().name.trim();
  const sms = Boolean(ways?.sms);
  const google = ways?.google ?? "";

  useEffect(() => {
    const none = { sms: false, google: "", me: null };
    fetch("/api/kirish").then((response) => (response.ok ? response.json() : none)).catch(() => none).then((answer) => setWays({ sms: Boolean(answer.sms), google: answer.google || "", me: answer.me ?? null, app: inApp() }));
  }, []);
  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait(wait - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  function goOn(found: number) {
    if (own || found) { router.push("/panel"); return; }
    patchOnboarding({ name: "", about: "", social: "", address: "", phone: typePhone(auth.phone) });
    // The name and direction typed on the front page are not asked again.
    const { niche, name: business, created } = wizardNow();
    const list = screensOf(niche);
    router.push(niche && business.trim() && !created ? `/boshlash?savol=${list[list.indexOf("nom") + 1]}` : "/boshlash");
  }
  const keep = () => patchAccount({ phone: typePhone(auth.phone), ...(name.trim() ? { name: name.trim() } : {}) });

  async function withGoogle(credential: string) {
    setError("");
    setBusy(true);
    // Sites already online from this browser are tied to the account too.
    const tokens = [online ? token : "", ...Object.values(saved).map((one) => (one.online ? one.token : ""))].filter(Boolean);
    const response = await fetch("/api/kirish/google", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ credential, tokens }) }).catch(() => null);
    setBusy(false);
    if (!response?.ok) { setError(response?.status === 429 ? "Juda ko'p urinish. Birozdan keyin qayta urinib ko'ring." : "Google bilan kirib bo'lmadi. Qayta urinib ko'ring."); return; }
    const answer = (await response.json()) as { name: string; email: string; sites: ServerSite[] };
    if (answer.sites.length) restoreSites(answer.sites, account.phone);
    patchAccount({ email: answer.email, ...(name.trim() || answer.name ? { name: name.trim() || answer.name } : {}) });
    if (!register && !answer.sites.length && !own) toast("info", "Bu hisobda hali sayt yo'q. Yangisini yarating");
    goOn(answer.sites.length);
  }

  async function sendCode() {
    setBusy(true);
    const response = await fetch("/api/kirish", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: auth.phone }) }).catch(() => null);
    setBusy(false);
    if (response?.ok) { setStep("code"); setCode(""); setWait(60); return; }
    setError(response?.status === 429 ? "Juda ko'p urinish. Birozdan keyin qayta urinib ko'ring." : "Kod yuborilmadi. Raqamni tekshirib qayta bosing.");
  }

  async function checkCode() {
    if (code.replace(/\D/g, "").length !== 6) { setError("SMS dagi 6 xonali kodni kiriting"); return; }
    setBusy(true);
    const response = await fetch("/api/kirish", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: auth.phone, code }) }).catch(() => null);
    setBusy(false);
    if (!response?.ok) {
      setError(response?.status === 401 ? "Kod noto'g'ri. Qayta tekshiring." : response?.status === 410 ? "Kod eskirgan. Yangi kod oling." : "Tekshirib bo'lmadi. Qayta urinib ko'ring.");
      return;
    }
    const answer = (await response.json()) as { phone: string; sites: ServerSite[] };
    if (answer.sites.length) restoreSites(answer.sites, answer.phone);
    keep();
    goOn(answer.sites.length);
  }

  function submit() {
    if (register && !name.trim()) { setError("Ismingizni yozing"); return; }
    if (!cleanPhone(auth.phone)) { setError("Telefon raqamini to'liq yozing"); return; }
    setError("");
    if (sms) { void (step === "phone" ? sendCode() : checkCode()); return; }
    keep();
    goOn(0);
  }

  async function leave() {
    setBusy(true);
    await fetch("/api/kirish", { method: "DELETE" }).catch(() => null);
    setBusy(false);
    setWays((old) => (old ? { ...old, me: null } : old));
  }

  const input = "h-[56px] w-full rounded-[14px] border-2 border-[#DDD2F0] bg-white px-4 text-[17.5px] font-semibold outline-none transition placeholder:font-medium placeholder:text-[#8A84AD] focus:border-[#7B2CF0] focus:shadow-[0_0_0_4px_#EFE4FF]";
  // Without SMS a number alone can't open the panel on a new device.
  const phoneForm = register || sms || own;
  return (
    <div className="grid min-h-[calc(100dvh/var(--ui))] grid-cols-[minmax(0,1fr)] bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]" style={{ color: W.ink }}>
      <div className="flex flex-col px-5 py-6 sm:px-10 sm:py-8">
        <Brand />
        <main className="m-auto w-full max-w-[420px] py-8">
          <h1 className="text-[36px] font-black leading-[1.06] tracking-[-0.045em] sm:text-[44px]">{ways?.me ? "Xush kelibsiz" : register ? "Ro'yxatdan o'ting" : "Panelga kiring"}</h1>
          <p className="mt-3 text-[17px] font-medium leading-snug" style={{ color: W.muted }}>{ways?.me ? "Hisobingiz ochiq, davom etishingiz mumkin." : register ? typed ? `Keyin bir necha savol, "${typed}" sayti tayyor.` : "Keyin bir necha savol, saytingiz tayyor." : "Saytlaringiz va buyurtmalaringiz sizni kutyapti."}</p>

          {ways === null ? <div className="mt-8 h-[260px] animate-pulse rounded-[18px] bg-[#F6F1FE]" aria-label="Yuklanmoqda" /> : ways.me ? (
            <div className="mt-8 rounded-[18px] bg-[#F6F1FE] p-5">
              <p className="text-[15.5px] font-medium" style={{ color: W.muted }}>Siz kirgansiz</p>
              <b className="mt-0.5 block truncate text-[18px] font-extrabold">{ways.me.name || ways.me.email}</b>
              <span className="block truncate text-[15.5px] font-medium" style={{ color: W.muted }}>{ways.me.email}</span>
              <button type="button" onClick={() => goOn(0)} className={cn(mainBtn, "mt-4 h-[54px] w-full text-[17.5px]")}>Davom etish <ArrowRight className="size-5" /></button>
              <button type="button" disabled={busy} onClick={() => void leave()} className="mt-2 h-11 w-full rounded-[12px] text-[16px] font-bold hover:bg-white" style={{ color: W.deep }}>Boshqa hisob bilan kirish</button>
            </div>
          ) : (
            <>
              {google ? (
                <div className="mt-8" aria-busy={busy}>
                  {ways.app ? <OpenOutside /> : <GoogleButton id={google} register={register} done={(credential) => void withGoogle(credential)} />}
                  <p className="mt-3 text-center text-[15px] font-medium leading-snug" style={{ color: W.muted }}>Google bilan panelingiz istalgan telefon va kompyuterda ochiladi.</p>
                </div>
              ) : null}
              {google && phoneForm ? <div className="my-6 flex items-center gap-4 text-[15px] font-semibold" style={{ color: W.muted }}><span className="h-px flex-1 bg-[#E2D9F2]" />yoki telefon raqam bilan<span className="h-px flex-1 bg-[#E2D9F2]" /></div> : null}
              {phoneForm ? (
                <form className={cn("space-y-4", !google && "mt-8")} noValidate onSubmit={(event) => { event.preventDefault(); submit(); }}>
                  {register ? (
                    <label className="block">
                      <span className="mb-1.5 block text-[15.5px] font-bold">Ismingiz</span>
                      <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="given-name" placeholder="Masalan: Ibrohim" className={input} />
                    </label>
                  ) : null}
                  <label className="block">
                    <span className="mb-1.5 block text-[15.5px] font-bold">Telefon raqamingiz</span>
                    <span className="flex h-[56px] overflow-hidden rounded-[14px] border-2 border-[#DDD2F0] bg-white transition focus-within:border-[#7B2CF0] focus-within:shadow-[0_0_0_4px_#EFE4FF]">
                      <span className="flex items-center border-r border-[#E7DCFA] px-4 text-[17.5px] font-bold">+998</span>
                      <input id="phone" type="tel" inputMode="tel" autoComplete="tel-national" value={auth.phone} onChange={(event) => { patchAuth({ phone: groupPhone(event.target.value) }); if (step === "code") setStep("phone"); }} placeholder="90 123 45 67" className="min-w-0 flex-1 px-4 text-[17.5px] font-semibold tabular-nums outline-none placeholder:font-medium placeholder:text-[#8A84AD]" />
                    </span>
                  </label>
                  {step === "code" ? (
                    <label className="block">
                      <span className="mb-1.5 block text-[15.5px] font-bold">SMS kod</span>
                      <input id="code" autoFocus inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="______" className={cn(input, "text-center text-[24px] tracking-[0.4em]")} />
                      <span className="mt-1.5 block text-[14.5px] font-medium" style={{ color: W.muted }}>Kod +998 {auth.phone} raqamiga yuborildi. {wait ? `Qayta yuborish: ${wait} s` : <button type="button" className="font-bold" style={{ color: W.primary }} onClick={() => void sendCode()}>Qayta yuborish</button>}</span>
                    </label>
                  ) : null}
                  {error ? <p role="alert" className="text-[15.5px] font-semibold text-[#B3261E]">{error}</p> : null}
                  <button type="submit" disabled={busy} className={cn(mainBtn, "h-[56px] w-full text-[18px]")}>{sms && step === "phone" ? "Kod olish" : register ? "Davom etish" : "Kirish"} <ArrowRight className="size-5" /></button>
                  {!sms && register ? <p className="text-center text-[14.5px] font-medium leading-snug" style={{ color: W.muted }}>Raqam bilan ochilgan panel shu brauzerda turadi.</p> : null}
                </form>
              ) : (
                <>
                  {error ? <p role="alert" className="mt-4 text-center text-[15.5px] font-semibold text-[#B3261E]">{error}</p> : null}
                  <p className="mt-6 rounded-[16px] bg-[#F6F1FE] p-4 text-[15.5px] font-medium leading-snug"><b className="block font-extrabold">Raqam bilan ochganmisiz?</b>Do&apos;koningiz ochiq turgan qurilmada &quot;Sozlamalar&quot;, keyin &quot;Hisobim&quot;ni oching va kodni shu telefonda skanerlang.</p>
                </>
              )}
            </>
          )}
          {ways?.me ? null : <p className="mt-7 text-center text-[16px] font-medium" style={{ color: W.muted }}>
            {register ? "Akkauntingiz bormi?" : "Hali saytingiz yo'qmi?"}{" "}
            <button type="button" className="min-h-11 px-1 font-extrabold" style={{ color: W.deep }} onClick={() => { setError(""); patchAuth({ mode: register ? "login" : "register" }); }}>{register ? "Kirish" : "Ro'yxatdan o'tish"}</button>
          </p>}
          <p className="mt-1 text-center"><Link href="/maxfiylik" className="inline-flex min-h-11 items-center text-[15px] font-semibold underline" style={{ color: W.muted }}>Maxfiylik siyosati</Link></p>
        </main>
      </div>
      <Showcase />
    </div>
  );
}

/** Inside Instagram or Telegram: the page has to be opened in the phone's own browser. */
function OpenOutside() {
  const { toast } = useApp();
  return (
    <div className="rounded-[16px] bg-[#FFF4DC] p-4 text-[15.5px] font-medium leading-snug text-[#4A3200]">
      <b className="block font-extrabold">Google bu oynada ochilmaydi</b>
      Havolani nusxalab, Chrome yoki Safari&apos;da oching.
      <button type="button" onClick={() => void navigator.clipboard?.writeText(window.location.href).then(() => toast("success", "Havola nusxalandi"), () => toast("error", "Nusxalab bo'lmadi"))} className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-white text-[15.5px] font-bold"><Copy className="size-5" />Havolani nusxalash</button>
    </div>
  );
}

/** What the owner gets: a real site made here and an order falling into its panel. */
function Showcase() {
  return (
    <aside className="relative hidden overflow-hidden bg-[#4A12C4] lg:block" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_12%,#8A3BF6_0%,transparent_62%)]" />
      <div className="relative mx-auto flex h-full max-w-[760px] flex-col justify-center px-10 py-12 text-white xl:px-14">
        <h2 className="max-w-[560px] text-[38px] font-black leading-[1.08] tracking-[-0.045em] xl:text-[46px]">Saytingiz ochiladi, buyurtma panelga tushadi</h2>
        <div className="relative mt-10 pb-16 pr-8">
          <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_40px_90px_rgba(18,4,60,.45)]">
            <div className="flex h-9 items-center gap-2 bg-[#EFEAF9] px-4">{["#FF6159", "#FFBD2E", "#28C840"].map((color) => <i key={color} className="size-2.5 rounded-full" style={{ background: color }} />)}</div>
            <img src="/design/tpl/azizparfums.jpg" alt="" className="block w-full" />
          </div>
          <div className="absolute bottom-0 right-0 w-[360px] rounded-[20px] bg-white p-4 text-[#18123F] shadow-[0_24px_60px_rgba(18,4,60,.4)]">
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-[13px] bg-[#EDE2FF] text-[#5B16D6]"><BellRing className="size-6" /></span><span className="flex-1 leading-tight"><b className="block whitespace-nowrap text-[16.5px] font-extrabold">Yangi buyurtma</b><span className="text-[14.5px] font-medium text-[#5F5890]">Panelga tushdi</span></span><b className="whitespace-nowrap text-[16.5px] font-extrabold tabular-nums">670 000 so&apos;m</b></div>
            <div className="mt-3 flex items-center gap-2.5 border-t border-[#EDE6FA] pt-3 text-[15px] font-medium"><ShoppingBag className="size-5 text-[#5B16D6]" />Arabians, 20 ml, 2 dona</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
