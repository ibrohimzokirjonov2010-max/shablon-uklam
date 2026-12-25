"use client";

import { useFood } from "@/lib/family";
import { later } from "@/components/parts";

const FoodKitchen = later("food-kitchen", "FoodKitchen");
const OrdersScreen = later("studio-sales", "OrdersScreen");

export default function Page() {
  return useFood() ? <FoodKitchen /> : <OrdersScreen />;
}
