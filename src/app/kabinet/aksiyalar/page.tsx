"use client";

import { useState } from "react";
import { CabinetShell } from "@/components/cabinet";
import { Badge, Button, Drawer, Input, Switch } from "@/components/ui";
import { useApp } from "@/lib/data/store";
import type { Promo } from "@/lib/data/types";

export default function PromosPage() {
  const { promos, upsertPromo, togglePromo, removePromo, newId, toast } = useApp();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Promo>({
    id: "",
    code: "YANGI10",
    type: "foiz",
    value: 10,
    used: 0,
    limit: 50,
    from: "01.12.2026",
    to: "31.12.2026",
    active: true,
    minOrder: 100000,
    newOnly: false,
  });
  return (
    <CabinetShell>
      <div className="px-8 py-7">
        <div className="flex items-center justify-between">
          <h1 className="text-[32px] font-bold text-ink">Aksiyalar va promo-kodlar</h1>
          <Button onClick={() => setOpen(true)}>+ Yangi promo-kod</Button>
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
          {promos.map((promo) => (
            <div key={promo.id} className="flex items-center gap-3 border-b border-line px-4 py-3 text-sm">
              <span className="rounded-lg bg-slate-100 px-2 py-1 font-semibold">{promo.code}</span>
              <span>{promo.type === "foiz" ? `−${promo.value}%` : promo.type}</span>
              <span className="flex-1 text-muted">{promo.used}/{promo.limit}</span>
              <span className="text-muted">{promo.from} — {promo.to}</span>
              <Switch checked={promo.active} onChange={() => togglePromo(promo.id)} />
              <Badge tone={promo.active ? "green" : "gray"}>{promo.active ? "Faol" : "O'chiq"}</Badge>
              <button className="text-danger" onClick={() => removePromo(promo.id)}>O&apos;chirish</button>
            </div>
          ))}
        </div>
      </div>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Yangi promo-kod"
        footer={<Button onClick={() => { upsertPromo({ ...draft, id: newId("pr") }); setOpen(false); toast("success", "Promo-kod saqlandi"); }}>Saqlash</Button>}
      >
        <div className="space-y-3">
          <Input value={draft.code} onChange={(event) => setDraft({ ...draft, code: event.target.value.toUpperCase() })} />
          <Input type="number" value={draft.value} onChange={(event) => setDraft({ ...draft, value: Number(event.target.value) })} suffix="%" />
          <Input type="number" value={draft.limit} onChange={(event) => setDraft({ ...draft, limit: Number(event.target.value) })} />
          <Switch checked={draft.newOnly} onChange={(newOnly) => setDraft({ ...draft, newOnly })} label="Faqat yangi mijozlar" />
        </div>
      </Drawer>
    </CabinetShell>
  );
}
