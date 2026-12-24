"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BarChart3, Check, Layers, ShieldCheck, Zap } from "lucide-react";
import { Brand, W, mainBtn } from "@/components/wizard-ui";
import { cleanPhone, groupPhone, typePhone } from "@/lib/phone";
import { screensOf } from "@/components/start-flow";
import { useWizard, wizardNow } from "@/lib/wizard";
import { cn } from "@/lib/cn";
import { useApp, type ServerSite } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";

const perks = [
  { icon: Zap, title: "6 ta oddiy qadam", text: "Dizayn va dasturlash bilish shart emas." },
  { icon: Layers, title: "Tayyor admin panel", text: "Buyurtmalar, mahsulotlar va mijozlar bir joyda." },
  { icon: BarChart3, title: "AI yordamchi", text: "Matn va ko'rinishni oddiy gap bilan o'zgartiring." },
];

export default function AuthPage() {
  const { auth, patchAuth, patchOnboarding, own, restoreSites, account, patchAccount } = useApp();
  const [name, setName] = useState(account.name === SAMPLE_OWNER ? "" : account.name ?? "");
  const router = useRouter();
  const [error, setError] = useState("");
  // SMS ulangan bo'lsa: raqam -> kod -> kirish. Ulanmagan bo'lsa eski oddiy yo'l ishlaydi.
  const [sms, setSms] = useState(false);
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const register = auth.mode === "register";
  const typed = useWizard().name.trim();

  useEffect(() => {
    fetch("/api/kirish").then((response) => (response.ok ? response.json() : null)).then((answer) => setSms(Boolean(answer?.sms))).catch(() => undefined);
  }, []);
  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait(wait - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  function goOn(found: number) {
    patchAccount({ phone: typePhone(auth.phone), ...(name.trim() ? { name: name.trim() } : {}) });
    if (own || found) { router.push("/panel"); return; }
    patchOnboarding({ name: "", about: "", social: "", address: "", phone: typePhone(auth.phone) });
    // The name and direction typed on the front page are not asked again.
    const { niche, name: business, created } = wizardNow();
    const list = screensOf(niche);
    router.push(niche && business.trim() && !created ? `/boshlash?savol=${list[list.indexOf("nom") + 1]}` : "/boshlash");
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
    if (register && !name.trim()) {
      setError("Ismingizni yozing");
      return;
    }
    if (!cleanPhone(auth.phone)) {
      setError("Telefon raqamini to'liq kiriting");
      return;
    }
    setError("");
    if (sms) { void (step === "phone" ? sendCode() : checkCode()); return; }
    if (!register && !own) { setError("SMS bilan kirish hali ulanmagan. Do'koningiz ochiq turgan qurilmada Sozlamalar, Hisobim bo'limiga kiring va kodni shu telefonda skanerlang."); return; }
    // SMS xizmati ulanmagan: yolg'on "kod yuborildi" o'rniga to'g'ridan-to'g'ri davom etadi.
    goOn(0);
  }

  const input = "h-[56px] w-full rounded-[14px] border-2 bg-white px-4 text-[18px] font-semibold outline-none focus:border-[#A66BF7]";
  return (
    <div className="grid min-h-screen grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" style={{ background: W.page, color: W.ink }}>
      <div className="flex flex-col justify-center px-5 py-8 sm:px-[72px]">
        <div className="mb-10"><Brand /></div>
        <h1 className="text-[38px] font-black leading-tight tracking-[-0.05em] sm:text-[46px]">{register ? "Ro'yxatdan o'tish" : "Kirish"}</h1>
        <p className="mt-2 max-w-[420px] text-[18px] font-semibold leading-snug" style={{ color: W.muted }}>{register ? typed ? `"${typed}" sayti shu raqamga saqlanadi. Keyin bir necha savol, sayt tayyor.` : "Saytingiz shu raqamga saqlanadi. Keyin bir necha savol, sayt tayyor." : "Telefon raqamingiz bilan kiring: saytlaringiz shu raqamga bog'langan."}</p>
        <form className="mt-8 max-w-[460px] space-y-4" onSubmit={(event) => { event.preventDefault(); submit(); }}>
          {register ? (
            <label className="block">
              <span className="mb-1.5 block text-[16px] font-extrabold">Ismingiz</span>
              <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="given-name" placeholder="Masalan: Ibrohim" className={input} style={{ borderColor: "#ECE4F8" }} />
            </label>
          ) : null}
          <label className="block">
            <span className="mb-1.5 block text-[16px] font-extrabold">Telefon raqamingiz</span>
            <span className="flex h-[56px] overflow-hidden rounded-[14px] border-2 bg-white focus-within:border-[#A66BF7]" style={{ borderColor: "#ECE4F8" }}>
              <span className="flex items-center border-r px-4 text-[18px] font-bold" style={{ borderColor: "#ECE4F8" }}>+998</span>
              <input id="phone" inputMode="tel" autoComplete="tel-national" value={auth.phone} onChange={(event) => { patchAuth({ phone: groupPhone(event.target.value) }); if (step === "code") setStep("phone"); }} placeholder="90 123 45 67" className="min-w-0 flex-1 px-4 text-[18px] font-semibold outline-none placeholder:text-[#B2ABCF]" />
            </span>
          </label>
          {step === "code" ? (
            <label className="block">
              <span className="mb-1.5 block text-[16px] font-extrabold">SMS kod</span>
              <input id="code" autoFocus inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="______" className={cn(input, "text-center text-[24px] tracking-[0.4em]")} style={{ borderColor: "#ECE4F8" }} />
              <span className="mt-1.5 block text-[14px] font-semibold" style={{ color: W.muted }}>Kod +998 {auth.phone} raqamiga yuborildi. {wait ? `Qayta yuborish: ${wait} s` : <button type="button" className="font-bold" style={{ color: W.primary }} onClick={() => void sendCode()}>Qayta yuborish</button>}</span>
            </label>
          ) : null}
          {error ? <p role="alert" className="text-[15px] font-semibold text-[#D93036]">{error}</p> : null}
          <button type="submit" disabled={busy} className={cn(mainBtn, "h-[58px] w-full text-[19px]")}>{sms && step === "phone" ? "Kod olish" : sms ? "Kirish" : register ? "Ro'yxatdan o'tish" : "Davom etish"} <ArrowRight className="size-5" /></button>
          <p className="flex items-start gap-2 text-[13.5px] font-semibold" style={{ color: W.muted }}><ShieldCheck className="mt-0.5 size-4 shrink-0" />{sms ? "Raqamingizga SMS kod keladi." : "SMS tasdiqlash hali ulanmagan: hozircha raqam bilan davom etasiz."} Google va Email orqali kirish tez orada.</p>
        </form>
        <p className="mt-8 max-w-[460px] text-center text-[16px] font-semibold" style={{ color: W.muted }}>
          {register ? "Akkauntingiz bormi?" : "Akkauntingiz yo'qmi?"}{" "}
          <button type="button" className="ml-1 font-extrabold" style={{ color: W.primary }} onClick={() => patchAuth({ mode: register ? "login" : "register" })}>{register ? "Kirish" : "Ro'yxatdan o'tish"}</button>
        </p>
      </div>
      <div className="relative hidden flex-col justify-center overflow-hidden px-14 lg:flex" style={{ background: "linear-gradient(150deg,#7B2CF0,#5212C9 70%,#8B47FA)" }}>
        <h2 className="max-w-[520px] text-[44px] font-black leading-[1.08] tracking-[-0.05em] text-white">Biznesingiz uchun sayt va admin panel, dasturchisiz</h2>
        <p className="mt-4 max-w-[480px] text-[19px] font-semibold text-white/85">Yo&apos;nalishni tanlaysiz, savollarga javob berasiz, AI dizayn taklif qiladi: sayt va buyurtmalar paneli bir vaqtda tayyor bo&apos;ladi.</p>
        <div className="mt-8 space-y-3">
          {perks.map((item) => (
            <div key={item.title} className="flex max-w-[480px] items-center gap-4 rounded-[18px] bg-white/10 p-4 text-white">
              <span className="grid size-[48px] shrink-0 place-items-center rounded-[14px] bg-white/15"><item.icon className="size-6" /></span>
              <div><div className="text-[18px] font-extrabold">{item.title}</div><div className="text-[15px] font-semibold text-white/80">{item.text}</div></div>
              <Check className="ml-auto size-5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
