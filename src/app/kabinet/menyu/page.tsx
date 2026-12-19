"use client";

import { useFood } from "@/components/food-admin";
import { FoodMenu } from "@/components/food-menu";
import { ProductsScreen } from "@/components/studio-products";

export default function Page() {
  return useFood() ? <FoodMenu /> : <ProductsScreen />;
}
