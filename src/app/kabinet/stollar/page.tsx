"use client";

import { useFood } from "@/lib/family";
import { later } from "@/lib/later";

const FoodTables = later(() => import("@/components/food-team").then((part) => part.FoodTables));
const OrdersScreen = later(() => import("@/components/studio-sales").then((part) => part.OrdersScreen));

export default function Page() {
  return useFood() ? <FoodTables /> : <OrdersScreen />;
}
