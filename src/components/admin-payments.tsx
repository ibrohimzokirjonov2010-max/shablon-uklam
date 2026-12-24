"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { AdminShell, Card, Pill } from "./admin-kit";
import { cn } from "@/lib/cn";
import { som } from "@/lib/format";
import { itemName, type PayItem } from "@/lib/pay-items";

type Row = { id: string; number: number; item: PayItem; amount: number; status: "pending" | "paid" | "cancel"; by_hand: boolean; created_at: string; paid_at: string | null; site: { name: string; slug: string } | null };
const NAME = { pending: ["Kutilmoqda", "orange"], paid: ["To'langan", "green"], cancel: ["Tushmagan", "gray"] } as const;
const when = (iso: string) => new Date(iso).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const button = "h-11 rounded-[12px] border border-[#DCD3EE] bg-white px-4 text-[15px] font-semibold hover:bg-[#F6F1FE]";

/** What owners paid Sayt Studio. A payment HamyonAPI did not see can be marked by hand after the money is seen on the card. */
export function AdminPayments() {
  const [data, setData] = useState<{ on: boolean; payments: Row[] } | null>(null);
  const [error, setError] = useState("");
  const [sure, setSure] = useState("");
  const load = useCallback(() => fetch("/admin/api/tolov").then(async (response) => { if (!response.ok) throw new Error(); setData(await response.json()); setError(""); }).catch(() => setError("To'lovlar o'qilmadi. Qayta urinib ko'ring.")), []);
  useEffect(() => { const first = window.setTimeout(load, 0); const timer = window.setInterval(() => { if (!document.hidden) void load(); }, 20_000); return () => { window.clearTimeout(first); window.clearInterval(timer); }; }, [load]);
  const act = async (id: string, hand: boolean) => {
    const response = await fetch("/admin/api/tolov", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, hand }) }).catch(() => null);
    setSure("");
    if (response?.ok) void load(); else setError("Bajarilmadi. Qayta bosing.");
  };
  const paid = data?.payments.filter((one) => one.status === "paid") ?? [];
  const month = paid.filter((one) => one.paid_at && new Date(one.paid_at).toISOString().slice(0, 7) === new Date().toISOString().slice(0, 7));
  const sum = (list: Row[]) => som(list.reduce((total, one) => total + Number(one.amount), 0));
  return (
    <AdminShell title="To'lovlar" side={<button type="button" aria-label="Yangilash" onClick={() => void load()} className={cn(button, "grid w-11 place-items-center !px-0")}><RefreshCw className="size-5" /></button>}>
      {error ? <p role="alert" className="mb-4 rounded-[14px] bg-[#FDE6E8] px-4 py-3 font-medium text-[#8F1220]">{error}</p> : null}
      {data && !data.on ? <p className="mb-4 rounded-[14px] bg-[#FFF0DB] px-5 py-4 leading-snug text-[#6B3A00]"><b>To&apos;lov hali yoqilmagan.</b> Vercel&apos;da HAMYON_SHOP_ID va HAMYON_SHOP_KEY ni qo&apos;ying, keyin qayta deploy qiling.</p> : null}
      {data ? (
        <>
          <div className="grid grid-cols-2 gap-3"><Card className="p-4 lg:p-5"><p className="text-[15px] font-medium text-[#5F5890]">Shu oy</p><p className="mt-1.5 text-[21px] font-extrabold tabular-nums tracking-[-0.03em] lg:text-[26px]">{sum(month)}</p></Card><Card className="p-4 lg:p-5"><p className="text-[15px] font-medium text-[#5F5890]">Jami, {paid.length} ta</p><p className="mt-1.5 text-[21px] font-extrabold tabular-nums tracking-[-0.03em] lg:text-[26px]">{sum(paid)}</p></Card></div>
          <Card className="mt-4 overflow-hidden">
            {data.payments.map((one) => (
              <div key={one.id} className="border-b border-[#F0EBF8] px-5 py-4 last:border-0">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2"><span className="min-w-0 flex-1 basis-[200px] leading-snug"><b>№{one.number}, {one.site?.name}</b><span className="block text-[14.5px] text-[#5F5890]">{itemName(one.item)}, {when(one.paid_at ?? one.created_at)}</span></span><b className="tabular-nums">{som(one.amount)}</b><Pill tone={NAME[one.status][1]}>{NAME[one.status][0]}{one.by_hand ? ", qo'lda" : ""}</Pill></div>
                {one.status === "paid" ? null : sure === one.id ? <div className="mt-3 rounded-[12px] bg-[#FFF0DB] p-4"><p className="leading-snug text-[#6B3A00]">Kartangizga {som(one.amount)} tushganini ko&apos;rdingizmi? Bosganingizdan keyin tarif ochiladi.</p><div className="mt-3 flex gap-2"><button type="button" onClick={() => void act(one.id, true)} className="h-11 rounded-[12px] bg-[#6A11E8] px-4 text-[15px] font-semibold text-white">Ha, tushgan</button><button type="button" onClick={() => setSure("")} className={button}>Yo&apos;q</button></div></div>
                  : <div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={() => void act(one.id, false)} className={button}>Qayta tekshirish</button><button type="button" onClick={() => setSure(one.id)} className={button}>Qo&apos;lda to&apos;langan deyish</button></div>}
              </div>
            ))}
            {data.payments.length ? null : <p className="px-5 py-14 text-center text-[#5F5890]">Hali to&apos;lov yo&apos;q.</p>}
          </Card>
        </>
      ) : error ? null : <p className="py-20 text-center text-[#5F5890]">O&apos;qilmoqda...</p>}
    </AdminShell>
  );
}
