"use client";

import { useFood } from "@/lib/family";
import { later } from "@/lib/later";

const FoodDish = later(() => import("@/components/food-menu").then((part) => part.FoodDish));
const ProductsScreen = later(() => import("@/components/studio-products").then((part) => part.ProductsScreen));

export default function Page() {
  return useFood() ? <FoodDish /> : <ProductsScreen />;
}
