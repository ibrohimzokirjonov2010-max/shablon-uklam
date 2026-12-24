"use client";

import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonServices } from "@/components/salon-services";
import { FoodCategories } from "@/components/food-categories";
import { ShopCats } from "@/components/shop-cats";
import { useShopPanel } from "@/lib/shop-panel";
import { ProductsScreen } from "@/components/studio-products";

export default function Page() {
  const [food, salon, shop] = [useFood(), useSalon(), useShopPanel()];
  return food ? <FoodCategories /> : salon ? <SalonServices /> : shop ? <ShopCats /> : <ProductsScreen />;
}
