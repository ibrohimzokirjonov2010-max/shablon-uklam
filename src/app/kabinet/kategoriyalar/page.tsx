"use client";

import { useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/components/parts";

const SalonServices = later("salon-services", "SalonServices");
const FoodCategories = later("food-categories", "FoodCategories");
const ShopCats = later("shop-cats", "ShopCats");
const ProductsScreen = later("studio-products", "ProductsScreen");

export default function Page() {
  const [food, salon, shop] = [useFood(), useSalon(), useShopPanel()];
  return food ? <FoodCategories /> : salon ? <SalonServices /> : shop ? <ShopCats /> : <ProductsScreen />;
}
