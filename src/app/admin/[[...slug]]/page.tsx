"use client";

import { useParams } from "next/navigation";
import type { ReactNode } from "react";
import {
  AdminClient,
  AdminClients,
  AdminHome,
  AdminShell,
  LoginAdmin,
  Payments,
  PlansEditor,
  SupportGate,
  TemplatesAdmin,
  Tickets,
} from "@/components/admin-app";
import { AiAdmin, Announcements, DomainsAdmin, LeadsAdmin, ReportsAdmin, SettingsAdmin, SitesAdmin, TeamAdmin } from "@/components/admin-extra";
import { som } from "@/lib/format";
import { adminClients } from "@/lib/data/seed";

export default function AdminPage() {
  const params = useParams<{ slug?: string[] }>();
  const slug = params.slug ?? [];
  const key = slug[0];
  if (key === "kirish") return <LoginAdmin />;
  if (!key) return <AdminHome />;
  if (key === "mijozlar" && slug[1]) return <AdminClient id={slug[1]} />;
  if (key === "mijozlar") return <AdminClients />;
  if (key === "saytlar") return <SitesAdmin />;
  if (key === "tolovlar") return <Payments />;
  if (key === "tariflar") return <PlansEditor />;
  if (key === "domenlar") return <DomainsAdmin />;
  if (key === "shablonlar") return <TemplatesAdmin />;
  if (key === "murojaatlar") return <Tickets />;
  if (key === "ai") return <AiAdmin />;
  if (key === "elonlar") return <Announcements />;
  if (key === "leadlar") return <LeadsAdmin />;
  if (key === "hisobotlar") return <ReportsAdmin />;
  if (key === "jamoa") return <TeamAdmin />;
  if (key === "tizim") return (
    <AdminShell title="Tizim holati" subtitle="Avto yangilanish: 30 s">
      <div className="mb-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">To&apos;lov tizimi sekin ishlamoqda</div>
      <div className="grid gap-3 md:grid-cols-4">
        {["Saytlar", "To'lov", "SMS", "AI", "DNS", "Saqlash", "Navbat", "Telegram"].map((name, index) => (
          <div key={name} className="rounded-2xl bg-white p-4 text-sm"><div className="font-medium">{name}</div><div className={index === 1 ? "text-warning" : "text-success"}>{index === 1 ? "Diqqat" : "Normal"}</div></div>
        ))}
      </div>
    </AdminShell>
  );
  if (key === "sozlamalar") return <SettingsAdmin />;
  if (key === "support") return <SupportGate />;
  if (key === "m") return <AdminMobile which={slug[1] ?? "umumiy"} />;
  return <AdminHome />;
}

function AdminPhone({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-[844px] w-[390px] shrink-0 flex-col overflow-hidden rounded-[40px] border-[10px] border-black bg-[#f4f7fb] text-ink">
      <div className="bg-[#071428] px-4 pb-3 pt-6 text-white">
        <div className="text-[11px]">9:41</div>
        <div className="mt-2 text-sm">Sayt Studio · Super-admin</div>
        <div className="text-lg font-semibold">{title}</div>
      </div>
      <div className="flex-1 overflow-auto p-3">{children}</div>
      <div className="flex justify-around border-t bg-white py-2 text-[10px] text-primary">
        <span>Umumiy</span><span>Mijozlar</span><span>To&apos;lovlar</span><span>Murojaatlar</span><span>Yana</span>
      </div>
    </div>
  );
}

function AdminMobile({ which }: { which: string }) {
  if (which === "umumiy" || which === "board") {
    return (
      <div className="flex min-h-screen gap-4 overflow-auto bg-[#eef3f8] p-6">
        <AdminPhone title="Kirish">
          <div className="rounded-2xl bg-white p-3 text-sm">
            <div>Email</div>
            <div className="mt-1 rounded-lg border px-2 py-2">admin@saytstudio.uz</div>
            <div className="mt-2 rounded-lg border px-2 py-2">••••••••</div>
            <div className="mt-3 rounded-xl bg-primary py-2 text-center text-white">Davom etish</div>
          </div>
        </AdminPhone>
        <AdminPhone title="Kod (2FA)">
          <div className="flex justify-center gap-1 text-lg">{["4", "7", "2", "9", "1", "6"].map((d) => <span key={d} className="grid size-10 place-items-center rounded-lg border">{d}</span>)}</div>
          <div className="mt-3 rounded-xl bg-primary py-2 text-center text-sm text-white">Kirish</div>
        </AdminPhone>
        <AdminPhone title="Umumiy">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-emerald-50 p-2"><div className="text-xs">Faol</div><b>1 248</b></div>
            <div className="rounded-xl bg-sky-50 p-2"><div className="text-xs">Tushum</div><b>{som(72400000)}</b></div>
            <div className="rounded-xl bg-violet-50 p-2"><div className="text-xs">Yangi</div><b>38</b></div>
            <div className="rounded-xl bg-red-50 p-2"><div className="text-xs">To&apos;lanmagan</div><b>14</b></div>
          </div>
          <svg viewBox="0 0 200 60" className="mt-3 h-16 w-full rounded-xl bg-white"><polyline fill="none" stroke="#0060FF" strokeWidth="2" points="0,40 40,36 80,30 120,28 160,18 200,12" /></svg>
        </AdminPhone>
        <AdminPhone title="Ogohlantirishlar">
          {["Yangi to'lov: ModaUZ", "To'lov xatosi: Nafis Parfum", "Tizim: SMS sekin", "Yangi murojaat #482"].map((item) => (
            <div key={item} className="mb-2 rounded-xl bg-white p-3 text-sm">{item}</div>
          ))}
        </AdminPhone>
      </div>
    );
  }
  const titles: Record<string, string> = {
    mijozlar: "Mijozlar",
    tolovlar: "To'lovlar",
    murojaatlar: "Murojaatlar",
    yana: "Saytlar va tizim",
  };
  return (
    <div className="min-h-screen bg-[#071428] text-white">
      <div className="mx-auto min-h-screen max-w-[430px] bg-[#f4f7fb] text-ink">
        <div className="bg-[#071428] px-4 py-4 text-white">
          <div className="text-sm">Sayt Studio</div>
          <div className="text-xs text-red-200">Super-admin</div>
          <h1 className="mt-2 text-xl font-semibold">{titles[which] ?? which}</h1>
        </div>
        <div className="space-y-2 p-4 pb-24">
          {which === "tolovlar" ? <div className="rounded-2xl bg-white p-4 text-2xl font-bold">{som(72400000)}<div className="text-xs text-success">+18.6%</div></div> : null}
          {which === "murojaatlar" ? ["#482 To'lov · Yuqori", "#479 Domen · O'rta", "#470 Shablon · Past"].map((item) => <div key={item} className="rounded-2xl bg-white p-3 text-sm">{item}</div>) : null}
          {which === "yana" ? ["Saytlar · SSL", "Tizim: 8 xizmat", "Leadlar · 42 yangi"].map((item) => <div key={item} className="rounded-2xl bg-white p-3 text-sm">{item}</div>) : null}
          {which !== "murojaatlar" && which !== "yana"
            ? adminClients.slice(0, 4).map((client) => (
              <div key={client.id} className="rounded-2xl bg-white p-3 text-sm">
                <div className="font-medium">{client.name}</div>
                <div className="text-muted">{client.status} · {som(client.mrr)}</div>
              </div>
            ))
            : null}
        </div>
        <nav className="fixed bottom-0 left-1/2 flex w-full max-w-[430px] -translate-x-1/2 justify-around border-t bg-white py-3 text-[11px]">
          {[
            ["/admin/m", "Umumiy"],
            ["/admin/m/mijozlar", "Mijozlar"],
            ["/admin/m/tolovlar", "To'lovlar"],
            ["/admin/m/murojaatlar", "Murojaatlar"],
            ["/admin/m/yana", "Yana"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="text-primary">{label}</a>
          ))}
        </nav>
      </div>
    </div>
  );
}
