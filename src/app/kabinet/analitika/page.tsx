"use client";

import { useAtir, useFood, useSalon, useShopPanel } from "@/lib/family";
import { Mine } from "@/components/studio-own";
import { later } from "@/components/parts";

const SalonStats = later("salon-stats", "SalonStats");
const FoodStats = later("food-stats", "FoodStats");
const OwnAnalytics = later("studio-own", "OwnAnalytics");
const AnalyticsScreen = later("studio-sales", "AnalyticsScreen");
const ShopStats = later("shop-stats", "ShopStats");
const AtirStats = later("atir-stats", "AtirStats");

export default function Page() {
  const [food, salon, atir, shop] = [useFood(), useSalon(), useAtir(), useShopPanel()];
  return atir ? <AtirStats /> : food ? <FoodStats /> : salon ? <SalonStats /> : shop ? <ShopStats /> : <Mine own={<OwnAnalytics />} sample={<AnalyticsScreen />} />;
}
