"use client";

import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonServices } from "@/components/salon-services";
import { FoodMenu } from "@/components/food-menu";
import { ProductsScreen } from "@/components/studio-products";

export default function Page() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodMenu /> : salon ? <SalonServices /> : <ProductsScreen />;
}
