"use client";

import { useFood } from "@/components/food-admin";
import { FoodSettings } from "@/components/food-settings";
import { useSalon } from "@/components/salon-admin";
import { SalonSettings } from "@/components/salon-settings";
import { Mine, OwnAccount } from "@/components/studio-own";
import { AccountScreen } from "@/components/studio-account";

export default function Page() {
  const [food, salon] = [useFood(), useSalon()];
  if (food) return <FoodSettings />;
  if (salon) return <SalonSettings />;
  return <Mine own={<OwnAccount />} sample={<AccountScreen />} />;
}
