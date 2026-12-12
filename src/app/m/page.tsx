"use client";

import Link from "next/link";
import { AppScreen } from "@/components/mobile-ui";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";

export default function MobileHome() {
  const { orders, setOrderStatus } = useApp();
  return (
    <div className="mx-auto min-h-screen max-w-[430px] bg-[#f7f9fc]">
      <AppScreen tab="/m">
        <h1 className="text-[26px] font-bold text-ink">Xayrli kun, Aziza</h1>
        <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm">
          <div className="text-sm text-muted">moda-uz.saytstudio.uz</div>
          <div className="text-xs font-medium text-success">Ishlayapti</div>
          <div className="mt-3 flex gap-2">
            <Link href="/s/moda-uz" className="inline-flex h-10 flex-1 items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white">Ochish</Link>
            <Link href="/studio/korish" className="inline-flex h-10 flex-1 items-center justify-center rounded-[10px] border border-line text-sm">Ulashish</Link>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            ["Buyurtmalar", "5"],
            ["Daromad", som(2450000)],
            ["Tashriflar", "132"],
            ["Yangi mijozlar", "4"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-3 shadow-sm">
              <div className="text-xs text-muted">{label}</div>
              <div className="text-lg font-semibold text-ink">{value}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-sm font-semibold">Yangi buyurtmalar</div>
        {orders.filter((order) => order.status === "yangi").map((order) => (
          <div key={order.id} className="mt-2 rounded-2xl bg-white p-3 shadow-sm">
            <div className="flex justify-between text-sm"><span>#{order.number}</span><b>{som(order.total)}</b></div>
            <div className="text-xs text-muted">{order.customer}</div>
            <button onClick={() => setOrderStatus(order.id, "jarayonda")} className="mt-2 h-10 w-full rounded-[10px] bg-primary text-sm font-semibold text-white">Qabul qilish</button>
          </div>
        ))}
      </AppScreen>
    </div>
  );
}
