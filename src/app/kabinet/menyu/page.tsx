"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicServices } from "@/components/clinic-services";
import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonServices } from "@/components/salon-services";
import { FoodMenu } from "@/components/food-menu";
import { ProductsScreen } from "@/components/studio-products";
import { useAtir } from "@/components/atir-kit";
import { AtirGoods } from "@/components/atir-goods";

function Other() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodMenu /> : salon ? <SalonServices /> : <ProductsScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirGoods /> : clinic ? <ClinicServices /> : <Other />;
}
