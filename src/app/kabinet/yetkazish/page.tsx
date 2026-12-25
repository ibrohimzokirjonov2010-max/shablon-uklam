"use client";

import { useFood } from "@/lib/family";
import { later } from "@/lib/later";

const FoodDelivery = later(() => import("@/components/food-team").then((part) => part.FoodDelivery));
const OrdersScreen = later(() => import("@/components/studio-sales").then((part) => part.OrdersScreen));

export default function Page() {
  return useFood() ? <FoodDelivery /> : <OrdersScreen />;
}
