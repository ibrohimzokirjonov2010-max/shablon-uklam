"use client";

import { useAtir, useClinic, useFood, useSalon } from "@/lib/family";
import { later } from "@/lib/later";

const ClinicServices = later(() => import("@/components/clinic-services").then((part) => part.ClinicServices));
const SalonServices = later(() => import("@/components/salon-services").then((part) => part.SalonServices));
const FoodMenu = later(() => import("@/components/food-menu").then((part) => part.FoodMenu));
const ProductsScreen = later(() => import("@/components/studio-products").then((part) => part.ProductsScreen));
const AtirGoods = later(() => import("@/components/atir-goods").then((part) => part.AtirGoods));

function Other() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodMenu /> : salon ? <SalonServices /> : <ProductsScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirGoods /> : clinic ? <ClinicServices /> : <Other />;
}
