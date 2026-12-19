"use client";

import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonStats } from "@/components/salon-stats";
import { FoodStats } from "@/components/food-stats";
import { Mine, OwnAnalytics } from "@/components/studio-own";
import { AnalyticsScreen } from "@/components/studio-sales";

export default function Page() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodStats /> : salon ? <SalonStats /> : <Mine own={<OwnAnalytics />} sample={<AnalyticsScreen />} />;
}
