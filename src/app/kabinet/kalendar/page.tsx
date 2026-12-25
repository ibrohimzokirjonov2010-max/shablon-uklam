"use client";

import { useClinic, useSalon } from "@/lib/family";
import { later } from "@/lib/later";

const ClinicVisits = later(() => import("@/components/clinic-visits").then((part) => part.ClinicVisits));
const SalonCalendar = later(() => import("@/components/salon-calendar").then((part) => part.SalonCalendar));
const OrdersScreen = later(() => import("@/components/studio-sales").then((part) => part.OrdersScreen));

function Other() {
  return useSalon() ? <SalonCalendar /> : <OrdersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  return useClinic() ? <ClinicVisits /> : <Other />;
}
