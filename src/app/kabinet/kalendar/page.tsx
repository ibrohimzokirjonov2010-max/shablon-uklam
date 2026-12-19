"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicVisits } from "@/components/clinic-visits";
import { SalonCalendar } from "@/components/salon-calendar";
import { useSalon } from "@/components/salon-admin";
import { OrdersScreen } from "@/components/studio-sales";

function Other() {
  return useSalon() ? <SalonCalendar /> : <OrdersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  return useClinic() ? <ClinicVisits /> : <Other />;
}
