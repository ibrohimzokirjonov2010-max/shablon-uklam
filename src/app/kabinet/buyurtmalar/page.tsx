"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicVisits } from "@/components/clinic-visits";
import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonVisits } from "@/components/salon-calendar";
import { FoodOrders } from "@/components/food-orders";
import { OrdersScreen } from "@/components/studio-sales";
import { useAtir } from "@/components/atir-kit";
import { AtirOrders } from "@/components/atir-orders";

function Other() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodOrders /> : salon ? <SalonVisits /> : <OrdersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirOrders /> : clinic ? <ClinicVisits /> : <Other />;
}
