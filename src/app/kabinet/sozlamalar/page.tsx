"use client";

import { useAtir, useClinic, useFood, useSalon, useShopPanel } from "@/lib/family";
import { Mine } from "@/components/studio-own";
import { later } from "@/lib/later";

const ClinicSettings = later(() => import("@/components/clinic-settings").then((part) => part.ClinicSettings));
const FoodSettings = later(() => import("@/components/food-settings").then((part) => part.FoodSettings));
const SalonSettings = later(() => import("@/components/salon-settings").then((part) => part.SalonSettings));
const OwnAccount = later(() => import("@/components/studio-own").then((part) => part.OwnAccount));
const AccountScreen = later(() => import("@/components/studio-account").then((part) => part.AccountScreen));
const ShopSettings = later(() => import("@/components/shop-settings").then((part) => part.ShopSettings));
const AtirSettings = later(() => import("@/components/atir-account").then((part) => part.AtirSettings));

function Other() {
  const [food, salon, shop] = [useFood(), useSalon(), useShopPanel()];
  if (food) return <FoodSettings />;
  if (salon) return <SalonSettings />;
  if (shop) return <ShopSettings />;
  return <Mine own={<OwnAccount />} sample={<AccountScreen />} />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirSettings /> : clinic ? <ClinicSettings /> : <Other />;
}
