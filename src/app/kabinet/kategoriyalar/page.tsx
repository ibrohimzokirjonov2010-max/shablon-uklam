"use client";

import { useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/lib/later";

const SalonServices = later(() => import("@/components/salon-services").then((part) => part.SalonServices));
const FoodCategories = later(() => import("@/components/food-categories").then((part) => part.FoodCategories));
const ShopCats = later(() => import("@/components/shop-cats").then((part) => part.ShopCats));
const ProductsScreen = later(() => import("@/components/studio-products").then((part) => part.ProductsScreen));

export default function Page() {
  const [food, salon, shop] = [useFood(), useSalon(), useShopPanel()];
  return food ? <FoodCategories /> : salon ? <SalonServices /> : shop ? <ShopCats /> : <ProductsScreen />;
}
