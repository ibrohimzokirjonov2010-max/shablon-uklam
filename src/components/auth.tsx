"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Copy, Store } from "lucide-react";
import { AuthFrame, AuthTabs, GoogleMark, Spin, field, secondBtn, useGoOn } from "./auth-kit";
import { W, mainBtn } from "./wizard-ui";
import { useApp, type ServerSite } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";
import { goToGoogle, inApp } from "@/lib/google-go";
import { cleanPhone, groupPhone, typePhone } from "@/lib/phone";
import { useWizard } from "@/lib/wizard";
import { cn } from "@/lib/cn";

type Ways = { sms: boolean; google: string; me: { email: string; name: string } | null; app: boolean };
type Bad = { at: "name" | "phone" | "code" | "all"; text: string } | null;

/** Signing up and signing in: the phone number first, Google under it. `google` is the site's public client id. */
export function Auth({ register, google: id }: { register: boolean; google: string }) {
  const { auth, patchAuth, own, sites, activeSiteId, restoreSites, account, patchAccount, toast } = useApp();
  const [name, setName] = useState(account.name === SAMPLE_OWNER ? "" : account.name ?? "");
  const goOn = useGoOn();
  const [bad, setBad] = useState<Bad>(null);
  // Qaysi yo'llar ulangan: Google, SMS yoki faqat raqam (panel shu brauzerda qoladi).
  const [ways, setWays] = useState<Ways | null>(null);
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState<"" | "google" | "form">("");
  const [wait, setWait] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const typed = useWizard().name.trim();
  const sms = Boolean(ways?.sms);
  const google = ways ? ways.google : id;
  const here = own ? sites.find((site) => site.id === activeSiteId)?.name ?? "" : "";

  useEffect(() => {
    const none = { sms: false, google: "", me: null };
    fetch("/api/kirish").then((response) => (response.ok ? response.json() : none)).catch(() => none).then((answer) => setWays({ sms: Boolean(answer.sms), google: answer.google || "", me: answer.me ?? null, app: inApp() }));
    // Coming back from Google with the browser's own arrow.
    const back = () => setBusy("");
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, []);
  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait(wait - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  const wrong = (at: NonNullable<Bad>["at"], text: string) => { setBad({ at, text }); if (at !== "all") form.current?.querySelector<HTMLInputElement>(`[name=${at}]`)?.focus(); };
  const keep = () => patchAccount({ phone: typePhone(auth.phone), ...(name.trim() ? { name: name.trim() } : {}) });
  const post = (body: object) => fetch("/api/kirish", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);

  async function sendCode() {
    setBusy("form");
    const response = await post({ phone: auth.phone });
    setBusy("");
    if (response?.ok) { setStep("code"); setCode(""); setWait(60); return; }
    wrong("phone", response?.status === 429 ? "Juda ko'p urinish. Birozdan keyin qayta urinib ko'ring." : "Kod yuborilmadi. Raqamni tekshirib qayta bosing.");
  }

  async function checkCode() {
    if (code.length !== 6) { wrong("code", "SMS dagi 6 xonali kodni kiriting."); return; }
    setBusy("form");
    const response = await post({ phone: auth.phone, code });
    setBusy("");
    if (!response?.ok) { wrong("code", response?.status === 401 ? "Kod noto'g'ri. Qayta tekshiring." : response?.status === 410 ? "Kod eskirgan. Yangi kod oling." : "Tekshirib bo'lmadi. Qayta urinib ko'ring."); return; }
    const answer = (await response.json()) as { phone: string; sites: ServerSite[] };
    if (answer.sites.length) restoreSites(answer.sites, answer.phone);
    keep();
    goOn(answer.sites.length);
  }

  function submit() {
    if (register && !name.trim()) { wrong("name", "Ismingizni yozing."); return; }
    if (!cleanPhone(auth.phone)) { wrong("phone", "Raqamni to'liq yozing. Masalan: 90 123 45 67."); return; }
    setBad(null);
    if (sms) { void (step === "phone" ? sendCode() : checkCode()); return; }
    keep();
    goOn(0);
  }

  async function leave() {
    setBusy("form");
    await fetch("/api/kirish", { method: "DELETE" }).catch(() => null);
    setBusy("");
    setWays((old) => (old ? { ...old, me: null } : old));
  }

  const edge = (at: string) => (bad?.at === at ? "border-[#C62828]" : "border-[#D0D9D5]");
  const said = (at: string) => (bad?.at === at ? <span id={`${at}-xato`} role="alert" className="mt-1.5 block text-[15px] font-medium text-[#B3261E]">{bad.text}</span> : null);
  const link = "font-bold underline-offset-4 hover:underline";
  // Without SMS a number alone can't open the panel on a new device.
  const phoneForm = register || sms;
  // A number alone keeps the panel in one browser, so without SMS codes Google comes first.
  const googleFirst = register && !sms && Boolean(google) && !ways?.app;
  const phoneWay = phoneForm ? (
            <form ref={form} className={cn("space-y-4", !googleFirst && "mt-6")} noValidate onSubmit={(event) => { event.preventDefault(); submit(); }}>
              {register ? (
                <label className="block">
                  <span className="mb-1.5 block text-[15.5px] font-semibold">Ismingiz</span>
                  <input name="name" value={name} onChange={(event) => { setName(event.target.value); setBad(null); }} autoComplete="given-name" aria-invalid={bad?.at === "name"} aria-describedby={bad?.at === "name" ? "name-xato" : undefined} placeholder="Masalan: Ibrohim" className={cn(field, edge("name"))} />
                  {said("name")}
                </label>
              ) : null}
              <label className="block">
                <span className="mb-1.5 block text-[15.5px] font-semibold">Telefon raqamingiz</span>
                <span className="relative block">
                  <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[17px] font-medium">+998</span>
                  <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" value={auth.phone} onChange={(event) => { patchAuth({ phone: groupPhone(event.target.value) }); setBad(null); if (step === "code") setStep("phone"); }} aria-invalid={bad?.at === "phone"} aria-describedby={bad?.at === "phone" ? "phone-xato" : undefined} placeholder="90 123 45 67" className={cn(field, "!pl-[68px] tabular-nums", edge("phone"))} />
                </span>
                {said("phone")}
              </label>
              {step === "code" ? (
                <label className="block">
                  <span className="mb-1.5 block text-[15.5px] font-semibold">SMS kod</span>
                  <input id="code" name="code" autoFocus inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(event) => { setCode(event.target.value.replace(/\D/g, "").slice(0, 6)); setBad(null); }} aria-invalid={bad?.at === "code"} className={cn(field, "text-center text-[22px] font-bold tabular-nums tracking-[0.3em]", edge("code"))} />
                  {said("code")}
                  <span className="mt-1.5 block text-[15px]" style={{ color: W.muted }}>Kod +998 {auth.phone} raqamiga yuborildi. {wait ? `Qayta yuborish: ${wait} s` : <button type="button" className={link} style={{ color: W.deep }} onClick={() => void sendCode()}>Qayta yuborish</button>}</span>
                </label>
              ) : null}
              <button type="submit" disabled={busy !== ""} className={cn(mainBtn, "h-[54px] w-full  text-[17px]")}>{busy === "form" ? <Spin /> : null}{sms && step === "phone" ? "Kod olish" : register ? "Davom etish" : "Kirish"}{busy === "form" ? null : <ArrowRight className="size-5" />}</button>
              {!sms ? <p className="text-[15px] leading-snug" style={{ color: W.muted }}>Raqam bilan panel faqat shu brauzerda ochiladi. Telefon almashsa ham kirish uchun Google&apos;ni tanlang.</p> : null}
            </form>
          ) : here ? (
            <button type="button" onClick={() => goOn(0)} className={cn(secondBtn, "h-[54px] w-full mt-6 px-4 text-[17px]")}><Store className="size-[22px] shrink-0" /><span className="truncate">{here} panelini ochish</span></button>
          ) : null;
  const divider = google && (phoneForm || here) ? <div className="my-5 flex items-center gap-4 text-[15px]" style={{ color: W.muted }}><span className="h-px flex-1 bg-[#E2E9E6]" />yoki<span className="h-px flex-1 bg-[#E2E9E6]" /></div> : null;
  const googleWay = google ? (
            <div className={googleFirst || !(phoneForm || here) ? "mt-6" : ""}>
              {ways?.app ? <OpenOutside /> : (
                <button type="button" data-google disabled={busy !== ""} onClick={() => { setBusy("google"); goToGoogle(google, register); }} className={cn(secondBtn, "h-[54px] w-full text-[17px]")}>
                  {busy === "google" ? <Spin /> : <GoogleMark />}{busy === "google" ? "Google ochilmoqda" : "Google bilan davom etish"}
                </button>
              )}
              {ways?.app ? null : <p className="mt-2.5 text-[15px] leading-snug" style={{ color: W.muted }}>Panelingiz istalgan qurilmada ochiladi.</p>}
            </div>
          ) : null;
  const me = ways?.me;
  return (
    <AuthFrame side={register ? "site" : "panel"}>
      {me ? null : <AuthTabs register={register} />}
      <h1 className="text-[28px] dsp font-black leading-[1.12] tracking-[-0.035em] sm:text-[34px]">{me ? "Xush kelibsiz" : register ? "Hisob oching" : "Hisobingizga kiring"}</h1>
      <p className="mt-2 text-[16.5px] leading-snug" style={{ color: W.muted }}>{me ? "Siz allaqachon kirgansiz." : register ? typed ? `"${typed}" sayti bir necha savoldan keyin tayyor.` : "Bir necha savol, keyin saytingiz tayyor." : "Saytlaringiz va buyurtmalaringiz shu yerda."}</p>

      {me ? (
        <div className="mt-6">
          <div className="flex items-center gap-3.5 rounded-[14px] border-[1.5px] border-[#E2E9E6] p-4">
            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-[#EDF4F1] text-[20px] font-extrabold" style={{ color: W.deep }}>{(me.name || me.email)[0].toUpperCase()}</span>
            <span className="min-w-0 leading-snug"><b className="block truncate text-[17px] font-bold">{me.name || me.email}</b><span className="block truncate text-[15.5px]" style={{ color: W.muted }}>{me.email}</span></span>
          </div>
          <button type="button" onClick={() => goOn(0)} className={cn(mainBtn, "mt-4 h-[54px] w-full  text-[17px]")}>Davom etish <ArrowRight className="size-5" /></button>
          <button type="button" disabled={busy !== ""} onClick={() => void leave()} className={cn(secondBtn, "mt-3 h-[54px] w-full text-[17px]")}>Boshqa hisob bilan kirish</button>
        </div>
      ) : (
        <>
          {googleFirst ? <>{googleWay}{divider}{phoneWay}</> : <>{phoneWay}{divider}{googleWay}</>}
          {phoneForm || here ? null : (
            <details className="group mt-6 rounded-[14px] border-[1.5px] border-[#E2E9E6]" open={!google || undefined}>
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 px-4 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">Telefon raqam bilan ochganmisiz?<ChevronDown className="size-5 shrink-0 transition group-open:rotate-180" /></summary>
              <p className="px-4 pb-4 text-[15.5px] leading-relaxed" style={{ color: W.muted }}>Panelingiz ochiq turgan qurilmada Sozlamalar bo&apos;limini, keyin Hisobimni oching. U yerdagi kodni shu telefon bilan skanerlang.</p>
            </details>
          )}
        </>
      )}
    </AuthFrame>
  );

  /** Inside Instagram or Telegram: the page has to be opened in the phone's own browser. */
  function OpenOutside() {
    return (
      <div className="rounded-[14px] bg-[#FFF4DC] p-4 text-[15.5px] leading-snug text-[#4A3200]">
        <b className="block font-bold">Google bu oynada ochilmaydi</b>
        Havolani nusxalab, Chrome yoki Safari&apos;da oching.
        <button type="button" onClick={() => void navigator.clipboard?.writeText(window.location.href).then(() => toast("success", "Havola nusxalandi"), () => toast("error", "Nusxalab bo'lmadi"))} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-white text-[16px] font-bold"><Copy className="size-5" />Havolani nusxalash</button>
      </div>
    );
  }
}
