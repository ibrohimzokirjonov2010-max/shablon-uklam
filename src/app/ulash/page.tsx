"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Store } from "lucide-react";
import { useApp } from "@/lib/data/store";
import { changedStore } from "@/lib/device";
import { markCopy, readCopy, type OwnerCopy } from "@/lib/owner-copy";

/** Opened by scanning the code in the panel: puts the same shop on this device. */
export default function LinkPage() {
  const app = useApp();
  const router = useRouter();
  const [copy, setCopy] = useState<OwnerCopy | "wait" | "bad" | "net">("wait");
  useEffect(() => {
    // Kalit manzil satrida va brauzer tarixida qolmaydi.
    const token = window.location.hash.slice(1) || window.sessionStorage.getItem("saytstudio-ulash") || "";
    window.sessionStorage.setItem("saytstudio-ulash", token);
    window.history.replaceState(null, "", "/ulash");
    let alive = true;
    void (/^[a-f0-9]{48}$/.test(token) ? readCopy(token) : Promise.resolve("owner" as const)).then((found) => { if (alive) setCopy(found === "owner" ? "bad" : found ?? "net"); });
    return () => { alive = false; };
  }, []);
  const open = () => {
    if (typeof copy === "string") return;
    window.sessionStorage.removeItem("saytstudio-ulash");
    const { sections, style, products, promos = [] } = copy.data;
    app.linkSite(copy);
    markCopy(copy.token, copy.updated_at, { sections: sections!, style: style!, products: products!, promos });
    const old = app.sites.find((site) => site.slug === copy.slug);
    if (old) changedStore.write({ ...changedStore.read(), [old.id]: false });
    router.replace("/kabinet");
  };
  return (
    <main className="grid min-h-screen place-items-center bg-[#F8F6FE] px-5 py-10 text-[#15103A]">
      <section className="w-full max-w-[460px] rounded-[26px] border border-[#E5DFF4] bg-white p-7 text-center">
        <span className="mx-auto grid size-[76px] place-items-center rounded-[22px] bg-[#EDE2FF] text-[#5A0BCB]">{copy === "wait" ? <LoaderCircle className="size-9 ss-spin" /> : <Store className="size-9" strokeWidth={1.8} />}</span>
        {typeof copy !== "string" ? (
          <>
            <h1 className="mt-5 text-[28px] font-extrabold leading-tight tracking-[-0.03em]">{copy.name}</h1>
            <p className="mt-2 text-[17px] leading-snug text-[#5B5480]">Do&apos;kon boshqaruvi shu qurilmada ham ochiladi. Bu qurilma sizniki bo&apos;lsagina davom eting.</p>
            <button type="button" onClick={open} className="mt-6 h-[56px] w-full rounded-[14px] bg-[#6A11E8] text-[18px] font-bold text-white hover:bg-[#5A0BCB]">Panelni ochish</button>
          </>
        ) : (
          <>
            <h1 className="mt-5 text-[26px] font-extrabold leading-tight tracking-[-0.03em]">{copy === "wait" ? "Do'kon ochilmoqda" : copy === "bad" ? "Kod eskirgan" : "Internetga ulanib bo'lmadi"}</h1>
            {copy === "wait" ? null : <p className="mt-2 text-[17px] leading-snug text-[#5B5480]">{copy === "bad" ? "Do'kon ochiq turgan qurilmada Sozlamalar, Hisobim bo'limiga kiring va kodni qayta skanerlang." : "Internetni tekshiring va qayta urinib ko'ring."}</p>}
            {copy === "net" ? <button type="button" onClick={() => window.location.reload()} className="mt-6 h-[56px] w-full rounded-[14px] bg-[#6A11E8] text-[18px] font-bold text-white">Qayta urinish</button> : null}
          </>
        )}
      </section>
    </main>
  );
}
