"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AuthFrame, GoogleMark, secondBtn, useGoOn } from "./auth-kit";
import { W, mainBtn } from "./wizard-ui";
import { useApp, type NewSite, type ServerSite } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";
import { backFromGoogle, forgetGoogle } from "@/lib/google-go";
import { cn } from "@/lib/cn";

/** Google sends the owner back here: the token is checked on the server and the sites come to this browser. */
export function AuthBack() {
  const app = useApp();
  const goOn = useGoOn();
  const [register, setRegister] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => {
    // Saqlangan do'kon o'qilganda daraxt qayta o'rnatiladi, shuning uchun ish keyingi navbatda boshlanadi.
    const timer = window.setTimeout(async () => {
      const back = backFromGoogle();
      setRegister(back.register);
      if ("problem" in back) { forgetGoogle(); setProblem(back.problem === "closed" ? "Google oynasi yopildi. Xohlasangiz, qayta urinib ko'ring." : "Kirish oxiriga yetmadi. Qaytadan boshlang."); return; }
      // Sites already online from this browser are tied to the account too.
      const tokens = [app.online ? app.token : "", ...Object.values(app.saved).map((one) => (one.online ? one.token : ""))].filter(Boolean);
      const response = await fetch("/api/kirish/google", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ credential: back.credential, nonce: back.nonce, tokens }) }).catch(() => null);
      forgetGoogle();
      if (!response?.ok) { setProblem(response?.status === 429 ? "Juda ko'p urinish bo'ldi. Birozdan keyin qayta urinib ko'ring." : response ? "Google hisobini tekshirib bo'lmadi. Qayta urinib ko'ring." : "Internet uzildi. Ulanishni tekshirib, qayta urinib ko'ring."); return; }
      const answer = (await response.json()) as { name: string; email: string; sites: ServerSite[]; draft: Omit<NewSite, "id" | "owner" | "phone"> | null };
      const mine = app.account.name && app.account.name !== SAMPLE_OWNER ? app.account.name : "";
      if (answer.sites.length) app.restoreSites(answer.sites, app.account.phone);
      // Chiqarilmagan sayt boshqa qurilmada boshlangan bo'lsa, shu yerda davom etadi.
      const draft = !app.own && !answer.sites.length && answer.draft?.sections && answer.draft.style && answer.draft.products ? answer.draft : null;
      if (draft) app.createSite({ ...draft, id: app.newId("site"), owner: mine || answer.name, phone: app.account.phone });
      app.patchAccount({ email: answer.email, ...(mine || answer.name ? { name: mine || answer.name } : {}) });
      if (!back.register && !answer.sites.length && !app.own && !draft) app.toast("info", "Bu hisobda hali sayt yo'q. Yangisini yarating");
      goOn(answer.sites.length + (draft ? 1 : 0));
    }, 80);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once for one return from Google
  }, []);
  const home = register ? "/royxatdan-otish" : "/kirish";
  return (
    <AuthFrame side={register ? "site" : "panel"}>
      <span className="relative grid size-[72px] place-items-center rounded-full bg-[#F6F1FE]"><GoogleMark size={30} />{problem ? null : <span aria-hidden className="absolute inset-0 rounded-full border-[3px] border-[#E2D3FB] border-t-[#7B2CF0] ss-spin" />}</span>
      <h1 className="mt-6 text-[30px] font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-[34px]">{problem ? "Kirib bo'lmadi" : "Hisobingiz ochilmoqda"}</h1>
      <p role={problem ? "alert" : "status"} className="mt-2.5 text-[17px] leading-snug" style={{ color: W.muted }}>{problem || "Bir necha soniya kuting."}</p>
      {problem ? <><Link href={home} className={cn(mainBtn, "mt-8 h-[54px] w-full text-[17px]")}>Qayta urinish</Link><Link href="/yordam" className={cn(secondBtn, "mt-3 h-[54px] w-full text-[17px]")}>Yordam olish</Link></> : null}
    </AuthFrame>
  );
}
