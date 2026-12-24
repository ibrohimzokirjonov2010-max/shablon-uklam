"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicSettings } from "@/components/clinic-settings";
import { useFood } from "@/components/food-admin";
import { FoodSettings } from "@/components/food-settings";
import { useSalon } from "@/components/salon-admin";
import { SalonSettings } from "@/components/salon-settings";
import { Mine, OwnAccount } from "@/components/studio-own";
import { AccountScreen } from "@/components/studio-account";
import { ShopSettings } from "@/components/shop-settings";
import { useShopPanel } from "@/lib/shop-panel";
import { useAtir } from "@/components/atir-kit";
import { AtirSettings } from "@/components/atir-account";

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
