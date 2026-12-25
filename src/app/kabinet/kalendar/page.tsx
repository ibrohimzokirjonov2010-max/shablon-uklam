"use client";

import { useClinic, useSalon } from "@/lib/family";
import { later } from "@/components/parts";

const ClinicVisits = later("clinic-visits", "ClinicVisits");
const SalonCalendar = later("salon-calendar", "SalonCalendar");
const OrdersScreen = later("studio-sales", "OrdersScreen");

function Other() {
  return useSalon() ? <SalonCalendar /> : <OrdersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  return useClinic() ? <ClinicVisits /> : <Other />;
}
