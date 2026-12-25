"use client";

import { useFood } from "@/lib/family";
import { later } from "@/lib/later";

const FoodKitchen = later(() => import("@/components/food-kitchen").then((part) => part.FoodKitchen));
const OrdersScreen = later(() => import("@/components/studio-sales").then((part) => part.OrdersScreen));

export default function Page() {
  return useFood() ? <FoodKitchen /> : <OrdersScreen />;
}
