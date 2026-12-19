"use client";

import { useFood } from "@/components/food-admin";
import { FoodCategories } from "@/components/food-categories";
import { ProductsScreen } from "@/components/studio-products";

export default function Page() {
  return useFood() ? <FoodCategories /> : <ProductsScreen />;
}
