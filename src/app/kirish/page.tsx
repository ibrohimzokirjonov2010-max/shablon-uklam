"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BarChart3, ChevronDown, Layers, Zap } from "lucide-react";
import { Logo } from "@/components/logo";
import { Brush, GoogleIcon, Laptop, TelegramIcon } from "@/components/icons";
import { StorePreview } from "@/components/site-preview";
import { cleanPhone, groupPhone, typePhone } from "@/lib/phone";
import { useApp, type ServerSite } from "@/lib/data/store";

const perks = [
  { icon: Zap, title: "Tez va oson", text: "Saytingizni 10 daqiqada yarating." },
  { icon: Layers, title: "Tayyor shablonlar", text: "Biznesingizga mos professional dizaynlar." },
  { icon: BarChart3, title: "Sotuvni oshiring", text: "Onlayn buyurtmalar va yangi mijozlar oling." },
];

export default function AuthPage() {
  const { auth, patchAuth, patchOnboarding, own, toast, restoreSites } = useApp();
  const router = useRouter();
  const [error, setError] = useState("");
  // SMS ulangan bo'lsa: raqam -> kod -> kirish. Ulanmagan bo'lsa eski oddiy yo'l ishlaydi.
  const [sms, setSms] = useState(false);
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const register = auth.mode === "register";

  useEffect(() => {
    fetch("/api/kirish").then((response) => (response.ok ? response.json() : null)).then((answer) => setSms(Boolean(answer?.sms))).catch(() => undefined);
  }, []);
  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait(wait - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  function goOn(found: number) {
    if (own || found) { router.push("/kabinet"); return; }
    if (!register) toast("info", "Bu raqamga bog'langan sayt topilmadi. Yangi sayt ochamiz.");
    patchOnboarding({ name: "", about: "", social: "", address: "", phone: typePhone(auth.phone) });
    router.push("/boshlash");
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
    goOn(answer.sites.length);
  }

  function submit() {
    if (!cleanPhone(auth.phone)) {
      setError("Telefon raqamini to'liq kiriting");
      return;
    }
    setError("");
    if (sms) { void (step === "phone" ? sendCode() : checkCode()); return; }
    // SMS xizmati ulanmagan: yolg'on "kod yuborildi" o'rniga to'g'ridan-to'g'ri davom etadi.
    goOn(0);
  }

  return (
    <div className="grid min-h-screen grid-cols-[minmax(0,1fr)] lg:grid-cols-[0.715fr_1fr]">
      <div className="flex flex-col justify-center bg-white px-6 py-8 sm:px-[82px]">
        <Link href="/" className="mb-9 w-fit">
          <Logo size={42} className="[&>span]:text-[25px]" />
        </Link>
        <h1 className="text-[42px] max-sm:text-[34px] font-extrabold leading-tight text-ink">{register ? "Ro'yxatdan o'tish" : "Kirish"}</h1>
        <p className="mt-2 max-w-[330px] text-[20px] leading-[1.45] text-muted">
          Sayt Studio&apos;da hisob oching va biznesingiz uchun sayt yarating.
        </p>
        <form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <label htmlFor="phone" className="mt-9 block text-[16px] font-medium text-ink">Telefon raqamingiz</label>
          <div className="mt-2.5 flex h-[56px] overflow-hidden rounded-[13px] border border-[#cfd9ea] focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <span className="flex items-center gap-2 border-r border-line px-5 text-[18px] font-semibold text-ink">+998 <ChevronDown className="size-4" /></span>
            <input
              id="phone"
              inputMode="tel"
              value={auth.phone}
              onChange={(event) => { patchAuth({ phone: groupPhone(event.target.value) }); if (step === "code") setStep("phone"); }}
              placeholder="90 123 45 67"
              className="min-w-0 flex-1 px-4 text-[18px] text-ink outline-none placeholder:text-muted"
            />
          </div>
          {step === "code" ? (
            <>
              <label htmlFor="code" className="mt-5 block text-[16px] font-medium text-ink">SMS kod</label>
              <input
                id="code"
                autoFocus
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="______"
                className="mt-2.5 h-[56px] w-full rounded-[13px] border border-[#cfd9ea] px-4 text-center text-[24px] font-semibold tracking-[0.4em] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <p className="mt-2 text-[14px] text-muted">
                Kod +998 {auth.phone} raqamiga yuborildi.{" "}
                {wait ? `Qayta yuborish: ${wait} s` : <button type="button" className="font-semibold text-primary" onClick={() => void sendCode()}>Qayta yuborish</button>}
              </p>
            </>
          ) : null}
          {error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}
          <button type="submit" disabled={busy} className="mt-6 inline-flex h-[57px] items-center justify-center gap-4 rounded-[13px] bg-primary text-[19px] font-semibold text-white disabled:opacity-60">
            {sms && step === "phone" ? "Kod olish" : sms ? "Kirish" : "Davom etish"} <ArrowRight className="size-6" />
          </button>
        </form>
        <div className="my-7 flex items-center gap-5 text-[16px] text-muted">
          <span className="h-px flex-1 bg-line" /> Yoki <span className="h-px flex-1 bg-line" />
        </div>
        <button onClick={() => toast("info", "Google orqali kirish hali ulanmagan. Telefon raqam bilan davom eting.")} className="flex h-[56px] items-center justify-center gap-5 rounded-[13px] border border-[#cfd9ea] text-[17.5px] font-semibold text-ink hover:bg-slate-50">
          <GoogleIcon className="size-7" /> Google bilan kirish
        </button>
        <button
          onClick={() => {
            toast("info", "Telegram orqali kirish hali ulanmagan. Telefon raqam bilan davom eting.");
          }}
          className="mt-4 flex h-[56px] items-center justify-center gap-5 rounded-[13px] border border-[#cfd9ea] text-[17.5px] font-semibold text-ink hover:bg-slate-50"
        >
          <TelegramIcon className="size-8 text-[#1d9bf0]" /> Telegram bilan kirish
        </button>
        <p className="mt-9 text-center text-[17px] text-muted">
          {register ? "Akkauntingiz bormi?" : "Akkauntingiz yo'qmi?"}{" "}
          <button className="ml-1 font-bold text-primary" onClick={() => patchAuth({ mode: register ? "login" : "register" })}>
            {register ? "Kirish" : "Ro'yxatdan o'tish"}
          </button>
        </p>
      </div>
      <div className="relative hidden overflow-hidden bg-[linear-gradient(160deg,#eff5ff,#e4eeff_60%,#dbe7ff)] lg:flex lg:flex-col lg:justify-center lg:pl-[58px] lg:pr-[50px]">
        <svg viewBox="0 0 760 840" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
          <path d="M640 0C600 130 470 170 520 330S700 400 760 380V0Z" fill="#d3e2ff" opacity="0.6" />
          <path d="M0 470C90 420 130 330 210 400S240 640 0 700Z" fill="#d3e2ff" opacity="0.55" />
          <path d="M420 840C520 760 640 830 760 740V840Z" fill="#c8daff" opacity="0.7" />
        </svg>
        <div className="relative">
          <div className="pl-9">
            <h2 className="text-[42px] max-sm:text-[34px] font-extrabold leading-[1.16] tracking-[-0.03em] text-ink">
              Biznesingizni<br /><Brush>onlaynga</Brush> olib chiqing
            </h2>
            <p className="mt-5 max-w-[420px] text-[20px] leading-[1.45] text-muted">Sayt Studio bilan dasturchisiz, tez va oson o&apos;z biznes saytingizni yarating.</p>
          </div>
          <svg viewBox="0 0 40 40" className="absolute right-[42px] top-[190px] size-10 text-primary" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden>
            <path d="M6 4l2 10M28 8l-9 11M36 27l-12 2" />
          </svg>
          <Laptop className="mx-auto mt-7 w-[570px] max-w-full">
            <StorePreview name="ModaWear" title={"Zamonaviy\nkiyimlar\nkolleksiyasi"} text="Ayollar va erkaklar uchun sifatli kiyimlar" image="/design/rack-plant.jpg" cta="Xarid qilish" />
          </Laptop>
          <div className="mt-6 grid grid-cols-3 gap-6">
            {perks.map((item) => (
              <div key={item.title}>
                <span className="grid size-[49px] place-items-center rounded-[13px] bg-white text-primary shadow-sm"><item.icon className="size-6" /></span>
                <div className="mt-2.5 text-[17px] font-bold text-ink">{item.title}</div>
                <p className="mt-0.5 text-[15.5px] leading-[1.35] text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
