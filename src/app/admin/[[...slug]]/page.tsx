"use client";

import { useParams } from "next/navigation";
import {
  AdminClient,
  AdminClients,
  AdminHome,
  AdminShell,
  GenericTable,
  LoginAdmin,
  Payments,
  PlansEditor,
  SupportGate,
  TemplatesAdmin,
  Tickets,
} from "@/components/admin-app";
import { DNS, som } from "@/lib/format";
import { adminClients } from "@/lib/data/seed";

export default function AdminPage() {
  const params = useParams<{ slug?: string[] }>();
  const slug = params.slug ?? [];
  const key = slug[0];
  if (key === "kirish") return <LoginAdmin />;
  if (!key) return <AdminHome />;
  if (key === "mijozlar" && slug[1]) return <AdminClient id={slug[1]} />;
  if (key === "mijozlar") return <AdminClients />;
  if (key === "saytlar") return <GenericTable title="Saytlar" rows={adminClients.map((client) => [client.name, client.url, "Chop etilgan", client.activity])} />;
  if (key === "tolovlar") return <Payments />;
  if (key === "tariflar") return <PlansEditor />;
  if (key === "domenlar") return <GenericTable title="Domenlar" rows={[["modauz.uz", "ModaUZ", "A ✓", "SSL ulangan"], ["parfumstore.uz", "ParfumStore", "A xato", "SSL xatosi"], ["cname", DNS.cnameValue, DNS.aRecord, "Kerakli yozuv"]]} />;
  if (key === "shablonlar") return <TemplatesAdmin />;
  if (key === "murojaatlar") return <Tickets />;
  if (key === "ai") return <GenericTable title="AI va ovoz sarfi" rows={[["Bu oy xarajat", som(4320000), "−18%", ""], ["Ovoz daqiqalari", "12 480", "+26%", ""], ["Limitdan oshgan", "6 mijoz", "Diqqat", ""]]} />;
  if (key === "elonlar") return <GenericTable title="E'lonlar" rows={[["Yangi tarif", "Panel", "Yuborilgan", "64%"], ["Texnik ish", "Telegram", "Rejalashtirilgan", "—"]]} />;
  if (key === "leadlar") return <GenericTable title="Leadlar" rows={[["Zara Boutique", "Kiyim", "82 ball", "Demo tayyor"], ["CoffeeHub", "Kafe", "64 ball", "Yozildi"]]} />;
  if (key === "hisobotlar") return <GenericTable title="Hisobotlar" rows={[["MRR", som(27600000), "30 kun", ""], ["Yangi mijozlar", "38", "Chiqib ketgan 8", ""], ["Sinovdan to'lov", "41.2%", "LTV " + som(1820000), ""]]} />;
  if (key === "jamoa") return <GenericTable title="Jamoa" rows={[["Admin", "Bosh admin", "2FA", "Bugun"], ["Madina", "Support", "2FA", "Kecha"], ["Jasur", "Buxgalter", "2FA yo'q", "3 kun"]]} />;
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
  if (key === "sozlamalar") return <GenericTable title="Platforma sozlamalari" rows={[["Click", "Ulangan", "Merchant", "Test o'chiq"], ["Payme", "Ulangan", "Merchant", "Test o'chiq"], ["Uzum", "Ulangan", "Merchant", "Test yoqilgan"]]} />;
  if (key === "support") return <SupportGate />;
  if (key === "m") return <AdminMobile which={slug[1] ?? "umumiy"} />;
  return <AdminHome />;
}

function AdminMobile({ which }: { which: string }) {
  const titles: Record<string, string> = {
    umumiy: "Umumiy holat",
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
          {which === "tolovlar" ? <div className="rounded-2xl bg-white p-4 text-2xl font-bold">{som(28450000)}</div> : null}
          {adminClients.slice(0, 4).map((client) => (
            <div key={client.id} className="rounded-2xl bg-white p-3 text-sm">
              <div className="font-medium">{client.name}</div>
              <div className="text-muted">{client.status} · {som(client.mrr)}</div>
            </div>
          ))}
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
