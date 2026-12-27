"use client";

import { useAtir, useClinic, useFood, useKlub, useSalon, useShopPanel } from "@/lib/family";
import { Mine } from "@/components/studio-own";
import { later } from "@/components/parts";

const ClinicSettings = later("clinic-settings", "ClinicSettings");
const FoodSettings = later("food-settings", "FoodSettings");
const SalonSettings = later("salon-settings", "SalonSettings");
const OwnAccount = later("studio-own", "OwnAccount");
const AccountScreen = later("studio-account", "AccountScreen");
const ShopSettings = later("shop-settings", "ShopSettings");
const AtirSettings = later("atir-account", "AtirSettings");

function Other() {
  const [food, salon, panel, klub] = [useFood(), useSalon(), useShopPanel(), useKlub()], shop = panel || klub;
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
