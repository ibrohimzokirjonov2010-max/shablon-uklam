"use client";

import { useFood } from "@/lib/family";
import { later } from "@/components/parts";

const FoodTables = later("food-team", "FoodTables");
const OrdersScreen = later("studio-sales", "OrdersScreen");

export default function Page() {
  return useFood() ? <FoodTables /> : <OrdersScreen />;
}
