"use client";

import { useFood } from "@/components/food-admin";
import { FoodStats } from "@/components/food-stats";
import { Mine, OwnAnalytics } from "@/components/studio-own";
import { AnalyticsScreen } from "@/components/studio-sales";

export default function Page() {
  return useFood() ? <FoodStats /> : <Mine own={<OwnAnalytics />} sample={<AnalyticsScreen />} />;
}
