"use client";

import { useFood } from "@/lib/family";
import { later } from "@/components/parts";

const FoodDish = later("food-menu", "FoodDish");
const ProductsScreen = later("studio-products", "ProductsScreen");

export default function Page() {
  return useFood() ? <FoodDish /> : <ProductsScreen />;
}
