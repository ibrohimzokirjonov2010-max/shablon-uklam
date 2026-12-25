"use client";

import { useFood } from "@/lib/family";
import { later } from "@/lib/later";

const FoodCategoryNew = later(() => import("@/components/food-categories").then((part) => part.FoodCategoryNew));
const ProductsScreen = later(() => import("@/components/studio-products").then((part) => part.ProductsScreen));

export default function Page() {
  return useFood() ? <FoodCategoryNew /> : <ProductsScreen />;
}
