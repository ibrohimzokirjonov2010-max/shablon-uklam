"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicPatients } from "@/components/clinic-patients";
import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonGuests } from "@/components/salon-guests";
import { FoodGuests } from "@/components/food-guests";
import { CustomersScreen } from "@/components/studio-sales";

function Other() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodGuests /> : salon ? <SalonGuests /> : <CustomersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  return useClinic() ? <ClinicPatients /> : <Other />;
}
