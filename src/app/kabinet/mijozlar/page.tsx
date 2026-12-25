"use client";

import { useAtir, useClinic, useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/lib/later";

const ShopPeople = later(() => import("@/components/shop-people").then((part) => part.ShopPeople));
const ClinicPatients = later(() => import("@/components/clinic-patients").then((part) => part.ClinicPatients));
const SalonGuests = later(() => import("@/components/salon-guests").then((part) => part.SalonGuests));
const FoodGuests = later(() => import("@/components/food-guests").then((part) => part.FoodGuests));
const CustomersScreen = later(() => import("@/components/studio-sales").then((part) => part.CustomersScreen));
const AtirPeople = later(() => import("@/components/atir-people").then((part) => part.AtirPeople));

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
