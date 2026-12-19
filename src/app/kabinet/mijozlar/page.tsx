"use client";

import { useFood } from "@/components/food-admin";
import { FoodGuests } from "@/components/food-guests";
import { CustomersScreen } from "@/components/studio-sales";

export default function Page() {
  return useFood() ? <FoodGuests /> : <CustomersScreen />;
}
