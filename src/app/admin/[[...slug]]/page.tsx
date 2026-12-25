"use client";

import { useParams } from "next/navigation";
import { AdminEvents, AdminHome, AdminOrders, AdminPeople, AdminSites } from "@/components/admin-live";
import { AdminDomains } from "@/components/admin-domains";
import { AdminPayments } from "@/components/admin-payments";
import { TeamTickets } from "@/components/admin-tickets";

export default function AdminPage() {
  const key = useParams<{ slug?: string[] }>().slug?.[0];
  if (key === "foydalanuvchilar") return <AdminPeople />;
  if (key === "saytlar") return <AdminSites />;
  if (key === "buyurtmalar") return <AdminOrders />;
  if (key === "tolovlar") return <AdminPayments />;
  if (key === "domenlar") return <AdminDomains />;
  if (key === "harakatlar") return <AdminEvents />;
  if (key === "murojaatlar") return <TeamTickets />;
  return <AdminHome />;
}
