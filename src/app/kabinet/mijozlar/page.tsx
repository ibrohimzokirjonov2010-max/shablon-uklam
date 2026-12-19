"use client";

import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonGuests } from "@/components/salon-guests";
import { FoodGuests } from "@/components/food-guests";
import { CustomersScreen } from "@/components/studio-sales";

export default function Page() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodGuests /> : salon ? <SalonGuests /> : <CustomersScreen />;
}
