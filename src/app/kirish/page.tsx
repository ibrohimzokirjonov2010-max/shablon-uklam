"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Send, Zap, Layers, BarChart3 } from "lucide-react";
import { Logo } from "@/components/logo";
import { MiniStore } from "@/components/site-preview";
import { photos } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";

export default function AuthPage() {
  const { auth, patchAuth, toast } = useApp();
  const router = useRouter();
  const [error, setError] = useState("");
  const register = auth.mode === "register";

  function submit() {
    const digits = auth.phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setError("Telefon raqamini to'liq kiriting");
      return;
    }
    setError("");
    patchAuth({ codeSent: true });
    toast("success", "Kod yuborildi");
    router.push("/m/kirish");
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center bg-white px-8 py-12 sm:px-16">
        <Link href="/" className="mb-10 w-fit">
          <Logo size={36} />
        </Link>
        <h1 className="text-[36px] font-bold tracking-tight text-ink">{register ? "Ro'yxatdan o'tish" : "Kirish"}</h1>
        <p className="mt-2 max-w-sm text-[15px] text-muted">
          Sayt Studio&apos;da hisob oching va biznesingiz uchun sayt yarating.
        </p>
        <label className="mt-8 block text-sm font-medium text-ink">Telefon raqamingiz</label>
        <div className="mt-2 flex gap-2">
          <div className="flex h-12 items-center rounded-[10px] border border-line px-3 text-sm font-medium">+998</div>
          <input
            value={auth.phone}
            onChange={(event) => patchAuth({ phone: event.target.value })}
            placeholder="90 123 45 67"
            className="h-12 flex-1 rounded-[10px] border border-line px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        {error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}
        <button onClick={submit} className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-primary text-[15px] font-semibold text-white hover:bg-primary-hover">
          <Send className="size-4" /> Kod yuborish
        </button>
        <div className="my-5 flex items-center gap-3 text-xs text-muted">
          <span className="h-px flex-1 bg-line" /> Yoki <span className="h-px flex-1 bg-line" />
        </div>
        <button onClick={() => toast("info", "Google orqali kirish tez orada")} className="flex h-12 items-center justify-center gap-2 rounded-[12px] border border-line text-sm font-medium">
          <span className="grid size-5 place-items-center rounded-full bg-white text-[13px] font-bold text-[#4285F4]">G</span>
          Google bilan kirish
        </button>
        <button onClick={() => { toast("info", "Telegram orqali kirish ochildi"); router.push("/m/kirish"); }} className="mt-2 flex h-12 items-center justify-center gap-2 rounded-[12px] border border-line text-sm font-medium">
          <Send className="size-4 text-sky-500" /> Telegram bilan kirish
        </button>
        <p className="mt-6 text-sm text-muted">
          {register ? "Akkauntingiz bormi?" : "Akkauntingiz yo'qmi?"}{" "}
          <button className="font-semibold text-primary" onClick={() => patchAuth({ mode: register ? "login" : "register" })}>
            {register ? "Kirish" : "Ro'yxatdan o'tish"}
          </button>
        </p>
      </div>
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#e8f1ff] via-[#f3f7ff] to-[#dbe8ff] lg:flex lg:flex-col lg:justify-center lg:px-14">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-white/50" />
        <div className="absolute -bottom-24 -left-16 size-80 rounded-full bg-primary/10" />
        <div className="relative">
          <h2 className="max-w-md text-[40px] font-bold leading-tight tracking-tight text-ink">
            Biznesingizni <span className="text-primary underline decoration-[3px] underline-offset-4">onlaynga</span> olib chiqing
          </h2>
          <p className="mt-3 max-w-sm text-body">Sayt Studio bilan dasturchisiz, tez va oson o&apos;z biznes saytingizni yarating.</p>
          <div className="relative mt-8">
            <div className="rounded-t-[18px] border-[10px] border-[#1f2937] bg-[#1f2937] shadow-lg">
              <div className="overflow-hidden rounded-t-lg bg-white">
                <MiniStore name="ModaWear" title="Zamonaviy kiyimlar kolleksiyasi" text="Ayollar va erkaklar uchun sifatli kiyimlar" image={photos.rack} cta="Xarid qilish" />
              </div>
            </div>
            <div className="mx-auto h-3 w-[86%] rounded-b-xl bg-[#9aa3b2]" />
            <div className="mx-auto h-2 w-[46%] rounded-b-md bg-[#c5ccd6]" />
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { icon: Zap, title: "Tez va oson", text: "Saytingizni 10 daqiqada yarating." },
              { icon: Layers, title: "Tayyor shablonlar", text: "Biznesingizga mos professional dizaynlar." },
              { icon: BarChart3, title: "Sotuvni oshiring", text: "Onlayn buyurtmalar va yangi mijozlar oling." },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <span className="mx-auto grid size-10 place-items-center rounded-xl bg-white text-primary shadow-sm">
                  <item.icon className="size-4" />
                </span>
                <div className="mt-2 text-sm font-semibold text-ink">{item.title}</div>
                <p className="mt-1 text-[11px] leading-snug text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
