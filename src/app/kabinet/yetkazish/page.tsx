"use client";

import { useFood } from "@/lib/family";
import { later } from "@/components/parts";

const FoodDelivery = later("food-team", "FoodDelivery");
const OrdersScreen = later("studio-sales", "OrdersScreen");

export default function Page() {
  return useFood() ? <FoodDelivery /> : <OrdersScreen />;
}
