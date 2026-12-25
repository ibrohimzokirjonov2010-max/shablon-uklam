"use client";

import { useFood } from "@/lib/family";
import { later } from "@/components/parts";

const FoodCategoryNew = later("food-categories", "FoodCategoryNew");
const ProductsScreen = later("studio-products", "ProductsScreen");

export default function Page() {
  return useFood() ? <FoodCategoryNew /> : <ProductsScreen />;
}
