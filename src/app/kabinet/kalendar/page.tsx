"use client";

import { SalonCalendar } from "@/components/salon-calendar";
import { useSalon } from "@/components/salon-admin";
import { OrdersScreen } from "@/components/studio-sales";

export default function Page() {
  return useSalon() ? <SalonCalendar /> : <OrdersScreen />;
}
