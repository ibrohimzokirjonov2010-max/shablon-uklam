"use client";

import { useFood } from "@/components/food-admin";
import { FoodKitchen } from "@/components/food-kitchen";
import { OrdersScreen } from "@/components/studio-sales";

export default function Page() {
  return useFood() ? <FoodKitchen /> : <OrdersScreen />;
}
