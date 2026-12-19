"use client";

import { useFood } from "@/components/food-admin";
import { FoodSettings } from "@/components/food-settings";
import { Mine, OwnAccount } from "@/components/studio-own";
import { AccountScreen } from "@/components/studio-account";

export default function Page() {
  if (useFood()) return <FoodSettings />;
  return <Mine own={<OwnAccount />} sample={<AccountScreen />} />;
}
