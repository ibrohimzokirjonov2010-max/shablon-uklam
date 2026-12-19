"use client";

import { useFood } from "@/components/food-admin";
import { FoodOrders } from "@/components/food-orders";
import { OrdersScreen } from "@/components/studio-sales";

export default function Page() {
  return useFood() ? <FoodOrders /> : <OrdersScreen />;
}
