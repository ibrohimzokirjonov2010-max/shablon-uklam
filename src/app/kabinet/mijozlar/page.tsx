"use client";

import { ShopPeople } from "@/components/shop-people";
import { useShopPanel } from "@/lib/shop-panel";
import { useClinic } from "@/components/clinic-kit";
import { ClinicPatients } from "@/components/clinic-patients";
import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonGuests } from "@/components/salon-guests";
import { FoodGuests } from "@/components/food-guests";
import { CustomersScreen } from "@/components/studio-sales";
import { useAtir } from "@/components/atir-kit";
import { AtirPeople } from "@/components/atir-people";

function Other() {
  const shop = useShopPanel();
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodGuests /> : salon ? <SalonGuests /> : shop ? <ShopPeople /> : <CustomersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirPeople /> : clinic ? <ClinicPatients /> : <Other />;
}
