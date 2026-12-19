"use client";

import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonSettings } from "@/components/salon-settings";
import { FoodStaff } from "@/components/food-team";
import { OrdersScreen } from "@/components/studio-sales";

export default function Page() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodStaff /> : salon ? <SalonSettings /> : <OrdersScreen />;
}
