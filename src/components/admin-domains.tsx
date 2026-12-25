"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { AdminShell, Card, Pill } from "./admin-kit";
import { cn } from "@/lib/cn";
import type { DomainKind, DomainState } from "@/lib/domain";
import { showPhone } from "@/lib/phone";

type Row = { id: string; name: string; kind: DomainKind; state: DomainState; gift: boolean; until: string | null; created_at: string; site: { name: string; slug: string; owner_phone: string | null; person: { name: string | null; phone: string | null } | null } | null };
const NAME: Record<DomainState, [string, "orange" | "green" | "gray"]> = { olinmoqda: ["Olish kerak", "orange"], kutilmoqda: ["Ulanmoqda", "orange"], ulandi: ["Ulangan", "green"], tolov: ["To'lanmagan", "gray"], band: ["Band ekan", "gray"] };
const button = "min-h-11 rounded-[12px] border border-[#DCD3EE] bg-white px-4 text-[15px] font-semibold hover:bg-[#F6F1FE] disabled:opacity-60";
const day = (iso: string) => new Date(iso).toLocaleDateString("ru-RU");

/** Domains the team has to buy at the registrar, and those owners tie themselves. */
export function AdminDomains() {
  const [data, setData] = useState<{ auto: boolean; list: Row[] } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const load = useCallback(() => fetch("/admin/api/domen").then(async (response) => { if (!response.ok) throw new Error(); setData(await response.json()); }).catch(() => setError("Domenlar o'qilmadi. Qayta urinib ko'ring.")), []);
  useEffect(() => { const first = window.setTimeout(load, 0); return () => window.clearTimeout(first); }, [load]);
  const act = async (id: string, what: string) => {
    setBusy(id); setError("");
    const response = await fetch("/admin/api/domen", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, act: what }) }).catch(() => null);
    const said = response?.ok ? null : ((await response?.json().catch(() => null)) as { error?: string } | null);
    setBusy("");
    if (response?.ok) void load(); else setError(said?.error === "dns" ? "Domen yozuvlari hali Vercel'ga qaramayapti." : "Bajarilmadi. Qayta bosing.");
  };
  const order: DomainState[] = ["olinmoqda", "kutilmoqda", "band", "tolov", "ulandi"];
  const list = [...(data?.list ?? [])].sort((a, b) => order.indexOf(a.state) - order.indexOf(b.state));
  return (
    <AdminShell title="Domenlar" side={<button type="button" aria-label="Yangilash" onClick={() => void load()} className={cn(button, "grid w-11 place-items-center !px-0")}><RefreshCw className="size-5" /></button>}>
      {error ? <p role="alert" className="mb-4 rounded-[14px] bg-[#FDE6E8] px-4 py-3 font-medium text-[#8F1220]">{error}</p> : null}
      {data && !data.auto ? <p className="mb-4 rounded-[14px] bg-[#FFF0DB] px-5 py-4 leading-snug text-[#6B3A00]"><b>Avtomatik ulash yoqilmagan.</b> Vercel&apos;da DOMAIN_TOKEN ni qo&apos;ying, keyin qayta deploy qiling. Ungacha har domenni Vercel: Settings, Domains bo&apos;limida qo&apos;lda qo&apos;shib, shu yerda &quot;Ulandi&quot;ni bosing.</p> : null}
      {data ? (
        <Card className="overflow-hidden">
          {list.map((one) => (
            <div key={one.id} data-domen={one.name} className="border-b border-[#F0EBF8] px-5 py-4 last:border-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2"><span className="min-w-0 flex-1 basis-[220px] leading-snug"><b className="break-all text-[17px]">{one.name}</b><span className="block text-[14.5px] text-[#5F5890]">{one.site?.name}, {one.site?.person?.name ?? "egasi"}{one.site?.owner_phone || one.site?.person?.phone ? `, ${showPhone(one.site.owner_phone || one.site.person!.phone!)}` : ""}. {one.kind === "oz" ? "O'z domeni" : one.gift ? "Sovg'a" : "Sotib olgan"}, {day(one.created_at)}{one.until ? `, ${day(one.until)} gacha` : ""}</span></span><Pill tone={NAME[one.state][1]}>{NAME[one.state][0]}</Pill></div>
              {one.state === "olinmoqda" ? <div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={busy === one.id} onClick={() => void act(one.id, "olindi")} className="min-h-11 rounded-[12px] bg-[#6A11E8] px-4 text-[15px] font-semibold text-white disabled:opacity-60">Registratordan olindi</button><button type="button" disabled={busy === one.id} onClick={() => void act(one.id, "band")} className={button}>Nom band ekan</button></div> : null}
              {one.state === "kutilmoqda" ? <div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={busy === one.id} onClick={() => void act(one.id, data.auto ? "qara" : "ulandi")} className={button}>{data.auto ? "Qayta tekshirish" : "Ulandi"}</button></div> : null}
            </div>
          ))}
          {list.length ? null : <p className="px-5 py-14 text-center text-[#5F5890]">Hali domen so&apos;ralmagan.</p>}
        </Card>
      ) : error ? null : <p className="py-20 text-center text-[#5F5890]">O&apos;qilmoqda...</p>}
    </AdminShell>
  );
}
