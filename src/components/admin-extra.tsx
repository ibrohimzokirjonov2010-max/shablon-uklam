"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminShell } from "./admin-app";
import { Badge, Button } from "./ui";
import { adminClients } from "@/lib/data/seed";
import { DNS, som } from "@/lib/format";
import { useApp } from "@/lib/data/store";

export function SitesAdmin() {
  const [open, setOpen] = useState<string | null>("moda");
  return (
    <AdminShell title="Saytlar" subtitle="326 ta sayt">
      <div className="mb-3 flex gap-2 text-sm">
        {[["Hammasi", "326"], ["Chop etilgan", "284"], ["Qoralama", "24"], ["To'xtatilgan", "18"], ["Demo", "36"]].map(([label, count], index) => (
          <span key={label} className={`rounded-full px-3 py-1 ${index === 0 ? "bg-primary text-white" : "bg-white ring-1 ring-line"}`}>{label} {count}</span>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-[1fr_300px]">
        <div className="overflow-hidden rounded-2xl bg-white">
          {adminClients.map((client) => (
            <button key={client.id} onClick={() => setOpen(client.id)} className="flex w-full items-center gap-3 border-b px-4 py-3 text-left text-sm">
              <span className="font-medium">{client.name}</span>
              <span className="text-primary">{client.url}</span>
              <Badge tone={client.status === "faol" ? "green" : "orange"}>{client.status === "faol" ? "Chop etilgan" : "Demo"}</Badge>
              <span className="ml-auto text-muted">{client.activity}</span>
            </button>
          ))}
        </div>
        {open ? (
          <aside className="rounded-2xl bg-white p-4 text-sm">
            <div className="font-semibold">{adminClients.find((c) => c.id === open)?.name}</div>
            <Link href="/s/moda-uz" className="mt-3 block rounded-lg bg-primary px-3 py-2 text-center text-white">Saytni ochish</Link>
            <Link href="/studio" className="mt-2 block rounded-lg border px-3 py-2 text-center">Muharrirda ochish</Link>
            <button className="mt-2 w-full rounded-lg bg-red-50 py-2 text-danger">O&apos;chirish</button>
          </aside>
        ) : null}
      </div>
    </AdminShell>
  );
}

export function DomainsAdmin() {
  const rows = [
    ["modauz.uz", "ModaUZ", "A ✓ CNAME ✓", "Ulangan"],
    ["parfumstore.uz", "ParfumStore", "A xato", "SSL xatosi"],
    ["coffeehub.uz", "CoffeeHub", "Kutilmoqda", "DNS"],
  ];
  return (
    <AdminShell title="Domenlar" subtitle={`A ${DNS.aRecord} · CNAME ${DNS.cnameValue}`}>
      <div className="mb-3 grid gap-3 md:grid-cols-4">
        {[["Ulangan", "52", "bg-emerald-50"], ["DNS kutilmoqda", "7", "bg-amber-50"], ["SSL xatosi", "2", "bg-red-50"], ["Muddati tugayapti", "3", "bg-orange-50"]].map(([label, value, bg]) => (
          <div key={label} className={`rounded-2xl p-4 ${bg}`}><div className="text-xs text-muted">{label}</div><div className="text-2xl font-bold">{value}</div></div>
        ))}
      </div>
      <div className="overflow-hidden rounded-2xl bg-white">
        {rows.map((row) => (
          <div key={row[0]} className="grid grid-cols-4 border-b px-4 py-3 text-sm">{row.map((cell) => <span key={cell}>{cell}</span>)}</div>
        ))}
      </div>
    </AdminShell>
  );
}

export function AiAdmin() {
  return (
    <AdminShell title="AI va ovoz sarfi" subtitle="Joriy oy">
      <div className="grid gap-3 md:grid-cols-4">
        {[[ "Bu oy AI xarajati", som(4320000), "−18%"], ["Ovoz daqiqalari", "12 480", "+26%"], ["O'rtacha 1 mijozga", som(20187), ""], ["Limitga yetganlar", "6", ""]].map(([l, v, t]) => (
          <article key={l} className="rounded-2xl bg-white p-4"><div className="text-xs text-muted">{l}</div><div className="text-xl font-bold">{v}</div><div className="text-xs text-success">{t}</div></article>
        ))}
      </div>
      <div className="mt-4 flex h-40 items-end gap-1 rounded-2xl bg-white p-4">
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i} className="flex flex-1 flex-col justify-end gap-0.5">
            <div className="rounded-t bg-primary" style={{ height: `${30 + (i % 5) * 12}px` }} />
            <div className="bg-teal-400" style={{ height: `${10 + (i % 3) * 8}px` }} />
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">3 ta mijoz kunlik limitdan oshgan. <button className="font-medium">Batafsil</button></div>
    </AdminShell>
  );
}

export function Announcements() {
  const { toast } = useApp();
  const [open, setOpen] = useState(true);
  return (
    <AdminShell title="E'lonlar" subtitle="Panel, Telegram, SMS">
      <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl bg-white">
          {[["Yangi tarif", "Panel", "Yuborilgan", "64%"], ["Texnik ish", "Telegram", "Rejalashtirilgan", "—"], ["Chegirma", "SMS", "Qoralama", "—"]].map((row) => (
            <div key={row[0]} className="grid grid-cols-4 border-b px-4 py-3 text-sm">{row.map((c) => <span key={c}>{c}</span>)}</div>
          ))}
        </div>
        {open ? (
          <aside className="rounded-2xl bg-white p-4 text-sm">
            <div className="flex justify-between font-semibold">E&apos;lon yaratish <button onClick={() => setOpen(false)}>×</button></div>
            <input defaultValue="Yangi tarif" className="mt-2 h-10 w-full rounded-lg border px-2" />
            <textarea defaultValue="Biznes tarifi yangilandi." className="mt-2 w-full rounded-lg border p-2" />
            <Button className="mt-3 w-full" onClick={() => toast("success", "Rejalashtirildi")}>Rejalashtirish</Button>
          </aside>
        ) : null}
      </div>
    </AdminShell>
  );
}

export function LeadsAdmin() {
  const cols = [["Yangi", 4], ["Demo tayyor", 2], ["Yozildi", 3], ["Yopildi", 2]] as const;
  return (
    <AdminShell title="Leadlar" subtitle="Sotuv voronkasi">
      <div className="flex gap-3 overflow-auto">
        {cols.map(([name, n]) => (
          <div key={name} className="w-56 shrink-0 rounded-2xl bg-slate-100 p-2">
            <div className="px-2 py-1 text-sm font-semibold">{name} · {n}</div>
            {Array.from({ length: n }, (_, i) => (
              <div key={i} className="mb-2 rounded-xl bg-white p-3 text-sm shadow-sm">
                <div className="font-medium">{i === 0 && name === "Yangi" ? "Zara Boutique" : `Lead ${i + 1}`}</div>
                <div className="text-xs text-muted">Kiyim · {70 + i} ball</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </AdminShell>
  );
}

export function ReportsAdmin() {
  return (
    <AdminShell title="Hisobotlar" subtitle="30 kun">
      <div className="grid gap-3 md:grid-cols-5">
        {[["MRR", som(27600000)], ["Yangi mijozlar", "38"], ["Chiqib ketganlar", "8"], ["Sinovdan to'lov", "41.2%"], ["LTV", som(1820000)]].map(([l, v]) => (
          <article key={l} className="rounded-2xl bg-white p-3"><div className="text-xs text-muted">{l}</div><div className="text-lg font-bold">{v}</div></article>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-white p-4">
        <div className="mb-2 font-semibold">Konversiya voronkasi</div>
        {[["Tashrif", 1240], ["Ro'yxat", 860], ["Sinov", 540], ["To'lov", 512]].map(([l, v], i) => (
          <div key={String(l)} className="mb-2">
            <div className="flex justify-between text-sm"><span>{l}</span><span>{v}</span></div>
            <div className="h-3 rounded bg-slate-100"><div className="h-full rounded bg-primary" style={{ width: `${100 - i * 18}%` }} /></div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}

export function TeamAdmin() {
  const people = [
    ["Admin", "Bosh admin", "gold"],
    ["Madina", "Support", "blue"],
    ["Jasur", "Buxgalter", "orange"],
    ["Sevara", "Sotuv menejeri", "green"],
  ] as const;
  return (
    <AdminShell title="Jamoa" subtitle="Rollar va 2FA">
      <div className="rounded-2xl bg-white">
        {people.map(([name, role, tone]) => (
          <div key={name} className="flex items-center gap-3 border-b px-4 py-3 text-sm">
            <span className="grid size-9 place-items-center rounded-full bg-slate-100 font-semibold">{name.slice(0, 1)}</span>
            <span className="flex-1">{name}</span>
            <Badge tone={tone === "gold" ? "gold" : tone === "blue" ? "blue" : tone === "orange" ? "orange" : "green"}>{role}</Badge>
            <Badge tone="green">2FA</Badge>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">2FA yoqilgan 6 (75%)</p>
    </AdminShell>
  );
}

export function SettingsAdmin() {
  const { toast } = useApp();
  return (
    <AdminShell title="Platforma sozlamalari" subtitle="To'lov tizimlari">
      <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <div className="space-y-1 text-sm">
          {["Umumiy", "To'lov tizimlari", "SMS", "Telegram bot", "AI va ovoz", "Domen va hosting"].map((item, index) => (
            <div key={item} className={`rounded-lg px-3 py-2 ${index === 1 ? "bg-primary text-white" : "bg-white"}`}>{item}</div>
          ))}
        </div>
        <div className="space-y-3">
          {["Click", "Payme", "Uzum"].map((name) => (
            <div key={name} className="rounded-2xl bg-white p-4 text-sm">
              <div className="flex items-center justify-between"><b>{name}</b><Badge tone="green">Ulangan</Badge></div>
              <div className="mt-2 text-muted">Merchant ID · ••••••</div>
            </div>
          ))}
          <Button onClick={() => toast("success", "Sozlamalar saqlandi")}>O&apos;zgarishlarni saqlash</Button>
        </div>
      </div>
    </AdminShell>
  );
}
