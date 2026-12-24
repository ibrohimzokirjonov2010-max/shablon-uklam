"use client";

import { useParams } from "next/navigation";
import { AdminClients, AdminHome, LoginAdmin, Payments, PlansEditor, SitesAdmin } from "@/components/admin-core";
import { AiAdmin, Announcements, DomainsAdmin, LeadsAdmin, TemplatesAdmin } from "@/components/admin-extra";
import { TeamTickets } from "@/components/admin-tickets";
import { AdminMobile } from "@/components/admin-phones";
import { AdminClient, ReportsAdmin, SettingsAdmin, SupportGate, SystemAdmin, TeamAdmin } from "@/components/admin-system";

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
  if (key === "murojaatlar") return <TeamTickets />;
  if (key === "ai") return <AiAdmin />;
  if (key === "elonlar") return <Announcements />;
  if (key === "leadlar") return <LeadsAdmin />;
  if (key === "hisobotlar") return <ReportsAdmin />;
  if (key === "jamoa") return <TeamAdmin />;
  if (key === "tizim") return <SystemAdmin />;
  if (key === "sozlamalar") return <SettingsAdmin />;
  if (key === "support") return <SupportGate />;
  if (key === "m") return <AdminMobile which={slug[1] ?? "umumiy"} />;
  return <AdminHome />;
}
