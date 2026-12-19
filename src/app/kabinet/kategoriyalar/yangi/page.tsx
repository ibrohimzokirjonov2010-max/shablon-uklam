"use client";

import { useFood } from "@/components/food-admin";
import { FoodCategoryNew } from "@/components/food-categories";
import { ProductsScreen } from "@/components/studio-products";

export default function Page() {
  return useFood() ? <FoodCategoryNew /> : <ProductsScreen />;
}
