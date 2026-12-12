"use client";

import { useState } from "react";
import { CabinetShell } from "@/components/cabinet";
import { Button } from "@/components/ui";
import { useApp } from "@/lib/data/store";

export default function TelegramPage() {
  const { toast } = useApp();
  const [linked, setLinked] = useState(false);
  const [owner, setOwner] = useState(true);
  const [operator, setOperator] = useState(true);
  return (
    <CabinetShell>
      <div className="mx-auto max-w-3xl px-8 py-8">
        <h1 className="text-[32px] font-bold text-ink">Buyurtmalar Telegramga kelsin</h1>
        <ol className="mt-4 space-y-3 text-sm text-body">
          <li>1. Telegramni oching va ModaUZ botini ishga tushiring.</li>
          <li>2. Telefondan QR ni skaner qiling yoki havolani oching.</li>
          <li>3. Bot tasdiqlagach, yangi buyurtma xabar bo&apos;lib keladi.</li>
        </ol>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="grid size-36 place-items-center rounded-xl bg-slate-100 text-sm text-muted">QR</div>
            <p className="mt-2 text-sm text-muted">Telefonda skaner qiling</p>
            <Button className="mt-4" onClick={() => { setLinked(true); toast("success", "Telegram ulandi"); }}>Telegramni ochish</Button>
            <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm">{linked ? "Ulandi ✓ — @moda_uz_admin" : "Kutilmoqda..."}</div>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5 text-sm">
            <div className="font-semibold text-ink">Kimlarga yuborilsin?</div>
            <label className="mt-3 flex items-center justify-between">Do&apos;kon egasi <input type="checkbox" checked={owner} onChange={() => setOwner(!owner)} /></label>
            <label className="mt-2 flex items-center justify-between">Operator <input type="checkbox" checked={operator} onChange={() => setOperator(!operator)} /></label>
          </div>
        </div>
      </div>
    </CabinetShell>
  );
}
