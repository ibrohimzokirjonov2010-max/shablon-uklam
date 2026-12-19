"use client";

import { useFood } from "@/components/food-admin";
import { FoodStaff } from "@/components/food-team";
import { OrdersScreen } from "@/components/studio-sales";

export default function Page() {
  return useFood() ? <FoodStaff /> : <OrdersScreen />;
}
