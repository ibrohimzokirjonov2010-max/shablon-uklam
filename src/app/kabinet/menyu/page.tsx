"use client";

import { useAtir, useClinic, useFood, useSalon } from "@/lib/family";
import { later } from "@/components/parts";

const ClinicServices = later("clinic-services", "ClinicServices");
const SalonServices = later("salon-services", "SalonServices");
const FoodMenu = later("food-menu", "FoodMenu");
const ProductsScreen = later("studio-products", "ProductsScreen");
const AtirGoods = later("atir-goods", "AtirGoods");

function Other() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodMenu /> : salon ? <SalonServices /> : <ProductsScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirGoods /> : clinic ? <ClinicServices /> : <Other />;
}
