"use client";

import { useFood } from "@/components/food-admin";
import { FoodDelivery } from "@/components/food-team";
import { OrdersScreen } from "@/components/studio-sales";

export default function Page() {
  return useFood() ? <FoodDelivery /> : <OrdersScreen />;
}
