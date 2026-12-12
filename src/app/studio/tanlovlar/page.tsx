"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

const icons = ["Savdo", "Yetkazish", "Aloqa", "Ijtimoiy"];

export default function Page() {
  const [icon, setIcon] = useState("Savdo");
  const [page, setPage] = useState("Katalog");
  return (
    <div className="min-h-screen bg-[#eef2f7] p-8">
      <h1 className="mb-4 text-2xl font-bold">Tanlash oynalari</h1>
      <div className="grid gap-4 lg:grid-cols-4">
        <section className="rounded-2xl bg-white p-3 shadow-md">
          <div className="mb-2 text-xs text-muted">1. Bo&apos;lim menyusi</div>
          {["Sozlash", "Nusxa olish", "Yuqoriga ko'chirish", "Pastga ko'chirish", "Yashirish"].map((item) => (
            <div key={item} className="rounded-lg px-2 py-2 text-sm hover:bg-slate-50">{item}</div>
          ))}
          <div className="px-2 py-2 text-sm text-danger">O&apos;chirish</div>
        </section>
        <section className="rounded-2xl bg-white p-3 shadow-md">
          <div className="mb-2 text-xs text-muted">2. Ikonka</div>
          <div className="flex flex-wrap gap-1">
            {icons.map((item) => (
              <button key={item} onClick={() => setIcon(item)} className={`rounded-full px-2 py-1 text-xs ${icon === item ? "bg-primary text-white" : "bg-slate-100"}`}>{item}</button>
            ))}
          </div>
        </section>
        <section className="rounded-2xl bg-white p-3 shadow-md">
          <div className="mb-2 text-xs text-muted">3. Havola</div>
          {["Bosh sahifa", "Katalog", "Aloqa"].map((item) => (
            <label key={item} className="flex items-center gap-2 py-1 text-sm"><input type="radio" checked={page === item} onChange={() => setPage(item)} />{item}</label>
          ))}
          <Button className="mt-2 w-full" size="sm">Saqlash</Button>
        </section>
        <section className="rounded-2xl bg-white p-3 shadow-md">
          <div className="mb-2 text-xs text-muted">4. Rang</div>
          <div className="h-24 rounded-lg bg-gradient-to-br from-white to-primary" />
          <div className="mt-2 font-mono text-sm">#0060FF</div>
        </section>
      </div>
    </div>
  );
}
