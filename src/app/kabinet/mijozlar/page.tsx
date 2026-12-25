"use client";

import { useAtir, useClinic, useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/components/parts";

const ShopPeople = later("shop-people", "ShopPeople");
const ClinicPatients = later("clinic-patients", "ClinicPatients");
const SalonGuests = later("salon-guests", "SalonGuests");
const FoodGuests = later("food-guests", "FoodGuests");
const CustomersScreen = later("studio-sales", "CustomersScreen");
const AtirPeople = later("atir-people", "AtirPeople");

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
