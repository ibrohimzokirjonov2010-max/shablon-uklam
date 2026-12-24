"use client";

import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonStats } from "@/components/salon-stats";
import { FoodStats } from "@/components/food-stats";
import { Mine, OwnAnalytics } from "@/components/studio-own";
import { AnalyticsScreen } from "@/components/studio-sales";
import { ShopStats } from "@/components/shop-stats";
import { useShopPanel } from "@/lib/shop-panel";
import { useAtir } from "@/components/atir-kit";
import { AtirStats } from "@/components/atir-stats";

export default function Page() {
  const [food, salon, atir, shop] = [useFood(), useSalon(), useAtir(), useShopPanel()];
  return atir ? <AtirStats /> : food ? <FoodStats /> : salon ? <SalonStats /> : shop ? <ShopStats /> : <Mine own={<OwnAnalytics />} sample={<AnalyticsScreen />} />;
}
